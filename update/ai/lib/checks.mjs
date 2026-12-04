// Post-build checks. Each returns { errors: string[], warnings: string[], info: {...} }.
import path from 'node:path';
import { MAX_PAGE_BYTES, mirrorBase } from './config.mjs';
import { itemKey } from './naming.mjs';
import { BANNED_RE, describeCodePoint } from './typography.mjs';

const posix = path.posix;
const LINK_RE = /\]\(([^)\s]+)\)/g;
const SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;

function limit(list, n = 20) {
    return list.length > n ? [...list.slice(0, n), `... and ${list.length - n} more`] : list;
}

/**
 * (a) Completeness against assets/search_index.json.
 * Every entry whose (m, t) pair is covered by an implemented area must have exactly
 * one planned page, that page must be written in this run (for rendered areas), and
 * an index page of its area must link to it. Uncovered pairs are "pending".
 */
export function checkCompleteness({ searchIndex, modules, registry, renderedAreas, pages, strict }) {
    const errors = [], warnings = [];
    const owner = new Map();
    for (const mod of modules) for (const [m, t] of mod.covers) owner.set(`${m}|${t}`, mod.area);

    // Mirror links from index pages, as ai/-relative paths.
    const linkedFromIndex = new Set();
    for (const [, page] of pages) {
        if (page.kind !== 'index') continue;
        for (const l of linksOf(page.content)) if (l.path) linkedFromIndex.add(l.path);
    }

    const pending = new Map();
    const missing = [], unindexed = [], unwritten = [];
    const covered = new Set();
    for (const e of searchIndex) {
        const pair = `${e.m}|${e.t}`;
        const area = owner.get(pair);
        if (!area) { pending.set(pair, (pending.get(pair) || 0) + 1); continue; }
        const key = itemKey(e.m, e.t, e.id);
        covered.add(key);
        const r = registry.byKey.get(key);
        if (!r) { missing.push(key); continue; }
        if (!renderedAreas.has(area)) continue;
        if (!pages.has(r.path)) unwritten.push(key);
        if (!linkedFromIndex.has(r.path)) unindexed.push(key);
    }
    if (missing.length) errors.push(`${missing.length} search_index entries of implemented areas have no page:`, ...limit(missing).map(s => '  ' + s));
    if (unwritten.length) errors.push(`${unwritten.length} planned pages were not written:`, ...limit(unwritten).map(s => '  ' + s));
    if (unindexed.length) errors.push(`${unindexed.length} item pages are not linked from any index page:`, ...limit(unindexed).map(s => '  ' + s));

    const extra = [...registry.byKey.keys()].filter(k => !covered.has(k));
    if (extra.length) warnings.push(`${extra.length} pages for items not in search_index (allowed):`, ...limit(extra, 5).map(s => '  ' + s));

    const pendingList = [...pending.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
    if (strict && pendingList.length) errors.push(`--strict: ${pendingList.length} (module, type) pairs have no area module:`, ...pendingList.map(([p, n]) => `  ${p} (${n})`));
    return { errors, warnings, info: { pending: pendingList } };
}

/** (b) Page size limit. */
export function checkSizes(pages) {
    const errors = [];
    let largest = { path: null, size: 0 }, total = 0;
    for (const [p, page] of pages) {
        const size = Buffer.byteLength(page.content, 'utf8');
        total += size;
        if (size > largest.size) largest = { path: p, size };
        if (size > MAX_PAGE_BYTES) errors.push(`page too large: ${p} (${size} bytes > ${MAX_PAGE_BYTES})`);
    }
    return { errors, warnings: [], info: { largest, total, count: pages.size } };
}

function stripCode(md) {
    return md.replace(/```[\s\S]*?```/g, '').replace(/(`+)[\s\S]*?\1/g, '');
}

/**
 * Links of a page that matter for the mirror: { target, path } for every absolute link below
 * mirrorBase() (SITE_URL + "ai/"), with `path` = the ai/-relative page path (null if the URL
 * leaves ai/), and { target, path: null, relative: true } for every relative link (the mirror
 * writes none; check (c) reports them). Other absolute URLs (interactive wiki, pictures) and
 * "#" anchors are not mirror links and are skipped.
 */
function linksOf(md) {
    const base = mirrorBase();
    const out = [];
    for (const m of stripCode(md).matchAll(LINK_RE)) {
        const t = m[1];
        if (t.startsWith('#')) continue;
        if (!SCHEME_RE.test(t)) { out.push({ target: t, path: null, relative: true }); continue; }
        if (!t.startsWith(base)) continue;
        let rel;
        try { rel = decodeURIComponent(t.slice(base.length).split('#')[0]); } catch { rel = '..'; }
        rel = posix.normalize(rel);
        out.push({ target: t, path: rel.startsWith('..') || rel.startsWith('/') ? null : rel });
    }
    return out;
}

/**
 * (c) Internal links. Every link between mirror pages is an absolute URL below mirrorBase()
 * (relative links are errors: chat tools cannot follow them). Each must hit a page written in
 * this run or a planned page of an implemented area that was not rendered in this run (--only).
 */
export function checkLinks(pages, plannedPaths) {
    const errors = [];
    const dead = [], relative = [];
    let n = 0;
    for (const [p, page] of pages) {
        for (const l of linksOf(page.content)) {
            n++;
            if (l.relative) { relative.push(`${p} -> ${l.target}`); continue; }
            if (!l.path) { dead.push(`${p} -> ${l.target} (leaves ai/)`); continue; }
            if (!pages.has(l.path) && !plannedPaths.has(l.path)) dead.push(`${p} -> ${l.target}`);
        }
    }
    if (relative.length) errors.push(`${relative.length} relative links (links between mirror pages must be absolute URLs below ${mirrorBase()}):`, ...limit(relative).map(s => '  ' + s));
    if (dead.length) errors.push(`${dead.length} dead internal links:`, ...limit(dead).map(s => '  ' + s));
    return { errors, warnings: [], info: { links: n } };
}

/** (d) No raw HTML tags or entities outside code spans. */
export function checkNoHtml(pages) {
    const errors = [];
    const bad = [];
    const TAG = /(^|[^\\])<\/?[A-Za-z][A-Za-z0-9-]*(\s[^<>]*)?\/?>/;
    const ENT = /(^|[^\\])&(#[0-9]+|#x[0-9a-fA-F]+|[A-Za-z][A-Za-z0-9]*);/;
    for (const [p, page] of pages) {
        const text = stripCode(page.content);
        const t = text.match(TAG), e = text.match(ENT);
        if (t) bad.push(`${p}: tag ${JSON.stringify(t[0].slice(t[1].length, 60))}`);
        if (e) bad.push(`${p}: entity ${JSON.stringify(e[0].slice(e[1].length))}`);
    }
    if (bad.length) errors.push(`${bad.length} raw HTML tags/entities in output:`, ...limit(bad).map(s => '  ' + s));
    return { errors, warnings: [], info: {} };
}

/**
 * (e) ASCII typography: no typographic punctuation (em/en dash, curly quotes, arrows,
 * breadcrumb marks, middle dot, multiplication sign, ellipsis, special spaces, invisible
 * marks) anywhere in the output, code included. Real letters (accents, umlauts) are allowed.
 * `files` is a Map path -> { content } (pages) or path -> content (root files).
 */
export function checkTypography(files) {
    const errors = [];
    const bad = [];
    const counts = new Map();
    for (const [p, v] of files) {
        const text = typeof v === 'string' ? v : v.content;
        if (!BANNED_RE.test(text)) continue;
        const seen = new Set();
        for (const ch of text) {
            if (!BANNED_RE.test(ch)) continue;
            const k = describeCodePoint(ch);
            counts.set(k, (counts.get(k) || 0) + 1);
            seen.add(k);
        }
        bad.push(`${p}: ${[...seen].sort().join(', ')}`);
    }
    if (bad.length) {
        const summary = [...counts.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, n]) => `${k} x${n}`).join(', ');
        errors.push(`${bad.length} files contain typographic characters (${summary}); output must be ASCII apart from letters:`, ...limit(bad).map(s => '  ' + s));
    }
    return { errors, warnings: [], info: {} };
}
