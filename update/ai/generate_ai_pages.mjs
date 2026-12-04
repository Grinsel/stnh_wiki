#!/usr/bin/env node
// Generates the plain-text mirror of the wiki under <repo>/ai/ for chatbots and AI agents:
// minimal static HTML pages (no JavaScript) with real <a href> links. Pages are built as
// Markdown (area modules, lib/site.mjs) and converted to HTML when written (lib/mdhtml.mjs,
// lib/htmlpage.mjs). Same data (assets/*.json) and same humanize logic (js/humanize.js,
// js/i18n.js) as the interactive pages, plus the root files llms.txt, robots.txt and
// sitemap.xml (repo root; <out>/_root/ with --out). See update/ai/README.md.
//
// Usage: node update/ai/generate_ai_pages.mjs [--areas a,b] [--only a,b] [--out <dir>] [--strict] [--base-url <url>]
//   --areas   load ONLY these area modules (others count as not implemented / pending)
//   --only    render only these areas (others stay as they are on disk; ai/index.html is rebuilt)
//   --out     write to <dir> (absolute or repo-relative) instead of <repo>/ai/
//   --strict  also fail when search_index has (module, type) pairs without an area module
//   --base-url  base of every absolute URL (mirror links, wiki links, root files), e.g.
//             http://127.0.0.1:8765/ for a local test; default (and committed) is DEFAULT_SITE_URL
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { AI_ROOT, AREAS_DIR, REPO_ROOT, MAX_PAGE_BYTES, DEFAULT_SITE_URL, SITE_URL, PAGE_EXT, setSiteUrl, mirrorUrl, mirrorBase } from './lib/config.mjs';
import { createRuntime, readRepoJson } from './lib/runtime.mjs';
import { Registry, buildAreaIndex, makePage, assembleItemPages, siteUrl } from './lib/site.mjs';
import { itemKey } from './lib/naming.mjs';
import { checkCompleteness, checkSizes, checkLinks, checkMarkup, checkTypography } from './lib/checks.mjs';
import { finalPage } from './lib/htmlpage.mjs';
import { GENERATOR_META } from './lib/mdhtml.mjs';
import { rootFilesDir, assertRootFilesWritable, writeRootFiles, ROOT_FILES } from './lib/rootfiles.mjs';
import { escapeMd, formatInt, code, compareKeys } from './lib/markdown.mjs';
import * as md from './lib/markdown.mjs';

const AREA_NAME_RE = /^[a-z][a-z0-9_]*$/;

function parseArgs(argv) {
    const args = { only: null, areas: null, out: null, strict: false, baseUrl: null };
    const list = (s) => (s || '').split(',').map(x => x.trim()).filter(Boolean);
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--strict') args.strict = true;
        else if (a === '--only') args.only = list(argv[++i]);
        else if (a.startsWith('--only=')) args.only = list(a.slice(7));
        else if (a === '--areas') args.areas = list(argv[++i]);
        else if (a.startsWith('--areas=')) args.areas = list(a.slice(8));
        else if (a === '--out') args.out = argv[++i] || '';
        else if (a.startsWith('--out=')) args.out = a.slice(6);
        else if (a === '--base-url') args.baseUrl = argv[++i] || '';
        else if (a.startsWith('--base-url=')) args.baseUrl = a.slice(11);
        else if (a === '--help' || a === '-h') { args.help = true; }
        else throw new Error(`unknown argument: ${a}`);
    }
    return args;
}

async function discoverModules(onlyAreas) {
    let files = fs.readdirSync(AREAS_DIR).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).sort();
    if (onlyAreas) {
        const available = new Set(files.map(f => f.slice(0, -4)));
        for (const a of onlyAreas) if (!available.has(a)) throw new Error(`--areas: unknown area "${a}" (available: ${[...available].join(', ') || 'none'})`);
        const wanted = new Set(onlyAreas);
        files = files.filter(f => wanted.has(f.slice(0, -4)));
    }
    const mods = [];
    for (const f of files) {
        const mod = (await import(pathToFileURL(path.join(AREAS_DIR, f)).href)).default;
        const where = `areas/${f}`;
        if (!mod || typeof mod !== 'object') throw new Error(`${where}: missing default export`);
        if (!AREA_NAME_RE.test(mod.area || '')) throw new Error(`${where}: area must match ${AREA_NAME_RE}`);
        if (`${mod.area}.mjs` !== f) throw new Error(`${where}: file name must be <area>.mjs (area "${mod.area}")`);
        if (!mod.title) throw new Error(`${where}: title missing`);
        if (!Array.isArray(mod.covers) || !mod.covers.length) throw new Error(`${where}: covers must list [m, t] pairs`);
        if (typeof mod.load !== 'function' || typeof mod.render !== 'function') throw new Error(`${where}: load() and render() required`);
        mods.push(mod);
    }
    const seen = new Map();
    for (const mod of mods) {
        for (const pair of mod.covers) {
            const k = `${pair[0]}|${pair[1]}`;
            if (seen.has(k)) throw new Error(`(m, t) pair ${k} claimed by both ${seen.get(k)} and ${mod.area}`);
            seen.set(k, mod.area);
        }
    }
    return mods;
}

function validateItems(mod, items) {
    if (!Array.isArray(items)) throw new Error(`${mod.area}.load() must return an array`);
    const pairs = new Set(mod.covers.map(([m, t]) => `${m}|${t}`));
    const keys = new Set();
    for (const it of items) {
        if (!it || typeof it.id !== 'string' || !it.id) throw new Error(`${mod.area}: item without string id`);
        if (!pairs.has(`${it.m}|${it.t}`)) throw new Error(`${mod.area}: item ${it.id} has (m, t) = (${it.m}, ${it.t}) not in covers`);
        if (typeof it.name !== 'string' || !it.name.trim()) throw new Error(`${mod.area}: item ${it.id} has no name`);
        const k = itemKey(it.m, it.t, it.id);
        if (keys.has(k)) throw new Error(`${mod.area}: duplicate item ${k}`);
        keys.add(k);
    }
}

function readDataVersion() {
    let build = null, timestamp = null;
    try {
        const src = fs.readFileSync(path.join(REPO_ROOT, 'js/build-version.js'), 'utf8');
        const m = src.match(/WIKI_BUILD_VERSION\s*=\s*['"]([^'"]+)['"]/);
        if (m) build = m[1];
    } catch { /* optional */ }
    try {
        const lu = readRepoJson('assets/last_update.json');
        if (lu && typeof lu.timestamp === 'string') timestamp = lu.timestamp;
    } catch { /* optional */ }
    return { build, timestamp };
}

const ROOT_HEADING = 'Star Trek: New Horizons Wiki - plain-text mirror for AI assistants';
const ROOT_TITLE = `# ${ROOT_HEADING}`;
const ROOT_PAGE = `index${PAGE_EXT}`;
// Root index of outputs written before the HTML change (04.12.: index.md with the Markdown
// title, before that with an em dash); still recognised by --out, so such a dir may be wiped.
const LEGACY_ROOT_TITLES = [ROOT_TITLE, `# Star Trek: New Horizons Wiki ${String.fromCharCode(0x2014)} plain-text mirror for AI assistants`];

function rootIndex(modules, itemsByArea, version) {
    const lines = [];
    lines.push(ROOT_TITLE, '');
    lines.push(`This is a plain-text copy of the ST: New Horizons wiki at [${siteUrl('')}](${siteUrl('')}), the off-game reference for the Stellaris mod *Star Trek: New Horizons*. The interactive wiki builds its pages with JavaScript; this mirror contains the same information (including tooltip and detail-panel data) as simple static HTML pages without JavaScript, generated from the same data files on every update. English only.`, '');
    const ver = [];
    if (version.timestamp) ver.push(`data updated ${version.timestamp.slice(0, 10)}`);
    if (version.build) ver.push(`build ${code(version.build)}`);
    if (ver.length) lines.push(`Data version: ${ver.join(', ')}.`, '');
    lines.push('## How to navigate', '');
    lines.push('- Pick an area below and open its index page. Large indexes are split into group pages (for example by category); every group page links back up.');
    lines.push('- Every entry (technology, building, event, ...) has its own page with its name, in-game ID, type, all properties, requirements, effects and what it unlocks.');
    lines.push(`- Every link between mirror pages is a normal link with a full absolute URL (for example [${mirrorUrl(`ships/index${PAGE_EXT}`)}](${mirrorUrl(`ships/index${PAGE_EXT}`)})), so each one can be opened exactly as written.`);
    lines.push(`- Entry pages are named after the in-game ID: ${code(`${mirrorBase()}<area>/<id>${PAGE_EXT}`)}. Characters other than A-Z, a-z, 0-9, ".", "_" and "-" are replaced by "_"; IDs that would clash get a suffix "~" plus 8 hex characters. If you know an ID you can open the page directly.`);
    lines.push('- Each entry page also links to the interactive wiki page for humans.');
    lines.push('- No page is larger than 50 KB. A very long entry is split into numbered parts that link to each other.', '');
    lines.push('## Areas', '');
    for (const mod of modules) {
        const n = itemsByArea.get(mod.area).length;
        let l = `- [${escapeMd(mod.title)}](${mirrorUrl(`${mod.area}/index${PAGE_EXT}`)}) - ${formatInt(n)} entries`;
        if (mod.description) l += ` - ${escapeMd(mod.description)}`;
        lines.push(l);
    }
    lines.push('');
    return lines.join('\n');
}

/** Delete `abs`, which must be the output root (validated by resolveOutDir) or inside it. */
function wipeDir(abs, aiRoot) {
    const rel = path.relative(aiRoot, abs);
    if (rel.startsWith('..') || path.isAbsolute(rel)) throw new Error(`refusing to delete ${abs}`);
    fs.rmSync(abs, { recursive: true, force: true });
}

/**
 * Output directory: <repo>/ai/ by default. A --out dir is only accepted if it is not the
 * repo root (or above it) and is missing, empty, or a previous output of this generator
 * (index.html with the generator meta tag, or an older index.md starting with a legacy root
 * title) - it gets wiped on a full run.
 */
function resolveOutDir(out) {
    if (out === null) return AI_ROOT;
    if (!out) throw new Error('--out needs a directory');
    const abs = path.resolve(REPO_ROOT, out);
    const relToRepo = path.relative(abs, REPO_ROOT);
    if (abs === path.parse(abs).root || relToRepo === '' || (!relToRepo.startsWith('..') && !path.isAbsolute(relToRepo))) {
        throw new Error(`--out ${abs}: must not be the repo root, a parent of it, or a drive root`);
    }
    if (fs.existsSync(abs)) {
        const entries = fs.readdirSync(abs);
        const read = (f) => (fs.existsSync(path.join(abs, f)) ? fs.readFileSync(path.join(abs, f), 'utf8') : '');
        const html = read(ROOT_PAGE), legacy = read('index.md');
        const ours = (html.startsWith('<!doctype html>') && html.includes(`<meta name="generator" content="${GENERATOR_META}">`))
            || LEGACY_ROOT_TITLES.some(t => legacy.startsWith(t));
        if (entries.length && !ours) throw new Error(`--out ${abs}: not empty and not a previous generator output (refusing to wipe)`);
    }
    return abs;
}

function printSection(title, res) {
    for (const w of res.warnings) console.log(`  warning: ${w}`);
    for (const e of res.errors) console.log(`  ERROR: ${e}`);
    console.log(`  [${res.errors.length ? 'FAIL' : 'ok'}] ${title}`);
}

async function main() {
    const t0 = process.hrtime.bigint();
    const args = parseArgs(process.argv.slice(2));
    if (args.help) {
        console.log('Usage: node update/ai/generate_ai_pages.mjs [--areas a,b] [--only a,b] [--out <dir>] [--strict] [--base-url <url>]');
        return 0;
    }
    if (args.baseUrl !== null) setSiteUrl(args.baseUrl);
    if (SITE_URL !== DEFAULT_SITE_URL) {
        console.log(`note: --base-url ${SITE_URL} (not the production URL ${DEFAULT_SITE_URL}); for local testing only, do not commit this output${args.out === null ? ' (ai/ and the root files in the repo root are overwritten)' : ''}`);
    }
    const aiRoot = resolveOutDir(args.out);
    // llms.txt, robots.txt, sitemap.xml: repo root, or <out>/_root/ for --out runs.
    const rootDir = rootFilesDir(args.out, aiRoot);
    if (args.out === null) assertRootFilesWritable(rootDir);

    const runtime = await createRuntime();
    const modules = await discoverModules(args.areas);
    const known = new Set(modules.map(m => m.area));
    if (args.only) for (const a of args.only) if (!known.has(a)) throw new Error(`--only: unknown area "${a}" (known: ${[...known].join(', ') || 'none'})`);
    const renderedAreas = new Set(args.only || modules.map(m => m.area));

    const searchIndex = readRepoJson('assets/search_index.json');
    const registry = new Registry(searchIndex);
    const ctx = {
        runtime,
        Humanize: runtime.Humanize,
        I18n: runtime.I18n,
        loc: runtime.locText,
        locMultiline: runtime.locTextMultiline,
        readJson: readRepoJson,
        importBrowserModule: runtime.importBrowserModule,
        searchIndex,
        registry,
        md,
        siteUrl,
    };

    // Load and render areas grouped by their localisation modules, so the I18n state (module
    // files + the full english.json) is rebuilt once per distinct list instead of once per area.
    // Output does not depend on this order (the root index keeps `modules` order).
    const locKey = (mod) => (mod.locModules || []).join('\u0000');
    const byLoc = modules.map((m, i) => ({ m, i })).sort((a, b) => compareKeys(locKey(a.m), locKey(b.m)) || a.i - b.i).map(x => x.m);

    // 1. Load every implemented area (cheap) so cross-area links and the root index are complete.
    const itemsByArea = new Map();
    for (const mod of byLoc) {
        const tl = process.hrtime.bigint();
        await runtime.setLocModules(mod.locModules || []);
        const items = await mod.load(ctx);
        validateItems(mod, items);
        registry.addArea(mod.area, items);
        itemsByArea.set(mod.area, items);
        console.log(`load  ${mod.area}: ${items.length} items (${Number(process.hrtime.bigint() - tl) / 1e6 | 0} ms)`);
    }

    // 2. Index layout for every area (planned paths for link checks), pages for rendered areas.
    const pages = new Map();
    const plannedPaths = new Set([ROOT_PAGE]);
    const listedByArea = new Map();
    for (const mod of modules) {
        const { pages: idxPages, listedOn } = buildAreaIndex(mod, itemsByArea.get(mod.area), registry);
        listedByArea.set(mod.area, listedOn);
        for (const p of idxPages) {
            plannedPaths.add(p.path);
            if (renderedAreas.has(mod.area)) pages.set(p.path, p);
        }
    }
    for (const r of registry.byKey.values()) plannedPaths.add(r.path);

    // 3. Render item pages.
    const areaStats = [];
    for (const mod of byLoc) {
        if (!renderedAreas.has(mod.area)) continue;
        const tr = process.hrtime.bigint();
        await runtime.setLocModules(mod.locModules || []);
        const listedOn = listedByArea.get(mod.area);
        const items = itemsByArea.get(mod.area);
        let n = 0, splitCount = 0;
        for (const item of items) {
            const planned = registry.get(item.m, item.t, item.id).path;
            const page = makePage(planned, ctx);
            const body = mod.render(item, page);
            const out = assembleItemPages(mod, item, body, planned, listedOn.get(itemKey(item.m, item.t, item.id)));
            if (out.length > 1) splitCount++;
            for (const p of out) {
                if (pages.has(p.path)) throw new Error(`page path collision: ${p.path}`);
                pages.set(p.path, p);
                n++;
            }
        }
        const ms = Number(process.hrtime.bigint() - tr) / 1e6 | 0;
        areaStats.push({ area: mod.area, items: items.length, pages: n, split: splitCount, ms });
        console.log(`render ${mod.area}: ${items.length} items -> ${n} item pages${splitCount ? ` (${splitCount} split into parts)` : ''} (${ms} ms)`);
    }

    // 4. Root index.
    const version = readDataVersion();
    pages.set(ROOT_PAGE, { path: ROOT_PAGE, content: rootIndex(modules, itemsByArea, version), kind: 'root', title: ROOT_HEADING });

    // Final form of every page (lib/htmlpage.mjs): ASCII typography over the Markdown
    // (generator text, humanize.js text and game text alike), then Markdown -> HTML document.
    // The last transformation before the checks, so what is checked is what is written.
    for (const page of pages.values()) {
        page.issues = [];
        const fin = finalPage(page.path, page.content, { title: page.title, issues: page.issues });
        page.content = fin.md;
        page.html = fin.html;
    }

    // Case-insensitive path uniqueness (Windows checkouts, predictable URLs).
    const lower = new Map();
    for (const p of pages.keys()) {
        const l = p.toLowerCase();
        if (lower.has(l)) throw new Error(`page paths differ only in case: ${lower.get(l)} / ${p}`);
        lower.set(l, p);
    }

    // 5. Checks.
    console.log('checks:');
    const completeness = checkCompleteness({ searchIndex, modules, registry, renderedAreas, pages, strict: args.strict });
    printSection('(a) completeness vs. search_index', completeness);
    const sizes = checkSizes(pages);
    printSection(`(b) page size <= ${MAX_PAGE_BYTES} bytes`, sizes);
    const links = checkLinks(pages, plannedPaths);
    printSection(`(c) internal links (${links.info.links} checked)`, links);
    const markup = checkMarkup(pages);
    printSection('(d) markup: no raw HTML in the Markdown, converter dialect, well-formed HTML', markup);
    const typo = checkTypography(pages);
    printSection('(e) ASCII typography (pages)', typo);
    if (completeness.info.pending.length) {
        console.log(`pending (no area module yet${args.strict ? '' : '; not an error without --strict'}):`);
        for (const [pair, n] of completeness.info.pending) console.log(`  ${pair}: ${n}`);
    }

    // 6. Write (even on check failure, so the output can be inspected).
    if (args.only) {
        for (const a of renderedAreas) wipeDir(path.join(aiRoot, a), aiRoot);
    } else {
        wipeDir(aiRoot, aiRoot);
    }
    const sorted = [...pages.keys()].sort();
    const dirs = new Set(sorted.map(p => path.posix.dirname(p)));
    for (const d of [...dirs].sort()) fs.mkdirSync(path.join(aiRoot, ...d.split('/')), { recursive: true });
    for (const p of sorted) fs.writeFileSync(path.join(aiRoot, ...p.split('/')), pages.get(p).html, 'utf8');
    const rootInfo = writeRootFiles(rootDir, aiRoot, modules, itemsByArea, version);
    const typoRoot = checkTypography(rootInfo.files);
    printSection('(e) ASCII typography (root files)', typoRoot);

    const failed = [completeness, sizes, links, markup, typo, typoRoot].some(r => r.errors.length);
    const kinds = { item: 0, index: 0, root: 0 };
    for (const p of pages.values()) kinds[p.kind]++;
    const ms = Number(process.hrtime.bigint() - t0) / 1e6 | 0;
    const splitItems = areaStats.reduce((a, s) => a + s.split, 0);
    console.log(`wrote ${pages.size} pages (${kinds.item} item, ${kinds.index} index, ${kinds.root} root), ${formatInt(sizes.info.total)} bytes to ${aiRoot === AI_ROOT ? path.relative(REPO_ROOT, AI_ROOT) : aiRoot}/`);
    console.log(`split entries: ${splitItems} item(s) written as several parts`);
    console.log(`largest page: ${sizes.info.largest.path} (${formatInt(sizes.info.largest.size)} bytes)`);
    console.log(`root files: ${ROOT_FILES.join(', ')} in ${rootDir === REPO_ROOT ? 'the repo root' : rootDir} (sitemap: ${formatInt(rootInfo.urls)} URLs, ${rootInfo.html} HTML pages)`);
    console.log(`${failed ? 'FAILED' : 'OK'} in ${ms} ms`);
    return failed ? 1 : 0;
}

main().then(rc => { process.exitCode = rc; }, err => {
    console.error(`ai generator: ${err && err.stack ? err.stack : err}`);
    process.exitCode = 2;
});
