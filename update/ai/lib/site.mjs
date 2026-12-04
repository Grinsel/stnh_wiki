// Site planning, index layout and page assembly for the /ai/ mirror.
//
// Paths in this module are POSIX paths relative to the ai/ root
// (e.g. "tech/tech_lasers_1.html", "tech/groups/physics.particles.html"). Pages are built as
// Markdown and written as HTML (lib/htmlpage.mjs); every size decision here is measured on that
// final HTML. Links between pages are written as absolute URLs (pageHref -> config.mirrorUrl),
// never relative.
import { INDEX_TARGET_BYTES, ITEM_SPLIT_BYTES, SITE_URL, PAGE_EXT, mirrorUrl } from './config.mjs';
import { escapeMd, escapeLineStart, code, compareKeys, formatInt } from './markdown.mjs';
import { htmlToMarkdown } from './html2md.mjs';
import { finalPageBytes } from './htmlpage.mjs';
import { inlineToHtml } from './mdhtml.mjs';
import { asciiTypography } from './typography.mjs';
import { renderRemainingFields } from './fallback.mjs';
import { objectFallback } from './objectfallback.mjs';
import { assignStems, itemKey, groupSlug } from './naming.mjs';

const bytes = (s) => Buffer.byteLength(s, 'utf8');
/** Bytes one "- item" line adds to the written HTML (<li>...</li> plus newline). */
const liBytes = (mdLine) => bytes(`<li>${inlineToHtml(asciiTypography(mdLine.replace(/^- /, '')))}</li>\n`);
const entries = (n) => `${formatInt(n)} ${n === 1 ? 'entry' : 'entries'}`;

/**
 * Href of a link to another mirror page: always the ABSOLUTE URL (mirrorUrl), never a relative
 * path; written as a real <a href> in the HTML page.
 */
export function pageHref(toPath) {
    return mirrorUrl(toPath);
}

/** Absolute URL on the public site for a site-root-relative path like "tech.html?focus=x". */
export function siteUrl(rel) {
    const safe = String(rel).replace(/^\/+/, '').replace(/[\s()<>]/g, c => encodeURIComponent(c));
    return SITE_URL + safe;
}

// ---------------------------------------------------------------------------
// Registry: every planned item page of every implemented area
// ---------------------------------------------------------------------------

export class Registry {
    constructor(searchIndex) {
        this.byKey = new Map();          // key -> { area, m, t, id, name, path }
        this.searchByKey = new Map();    // key -> search_index entry
        for (const e of searchIndex) this.searchByKey.set(itemKey(e.m, e.t, e.id), e);
    }

    /** Register all items of one area; returns Map(key -> planned path). */
    addArea(areaName, items) {
        const stems = assignStems(items);
        for (const it of items) {
            const key = itemKey(it.m, it.t, it.id);
            if (this.byKey.has(key)) throw new Error(`duplicate item ${key} (area ${areaName}, already in ${this.byKey.get(key).area})`);
            const stem = stems.get(key);
            this.byKey.set(key, { area: areaName, m: it.m, t: it.t, id: it.id, name: it.name, path: `${areaName}/${stem}${PAGE_EXT}` });
        }
    }

    get(m, t, id) { return this.byKey.get(itemKey(m, t, id)) || null; }
    search(m, t, id) { return this.searchByKey.get(itemKey(m, t, id)) || null; }
}

// ---------------------------------------------------------------------------
// Index layout
// ---------------------------------------------------------------------------

function sortItems(list) {
    return list.slice().sort((a, b) =>
        compareKeys(a.sortKey ?? [a.name], b.sortKey ?? [b.name]) || compareKeys(a.id, b.id) || compareKeys(a.t, b.t));
}

function buildTree(items) {
    const root = { label: null, children: new Map(), items: [] };
    for (const it of items) {
        let node = root;
        for (const label of it.group || []) {
            const l = String(label);
            if (!node.children.has(l)) node.children.set(l, { label: l, children: new Map(), items: [] });
            node = node.children.get(l);
        }
        node.items.push(it);
    }
    return root;
}

function subtreeCount(node) {
    let n = node.items.length;
    for (const c of node.children.values()) n += subtreeCount(c);
    return n;
}

function sortedChildren(node) {
    return [...node.children.values()].sort((a, b) => compareKeys(a.label, b.label));
}

/** Assign unique slugs to siblings (deterministic: sorted labels, "-2", "-3" on clashes). */
function childSlugs(node) {
    const used = new Map();
    const out = new Map();
    for (const c of sortedChildren(node)) {
        let s = groupSlug(c.label);
        const n = (used.get(s) || 0) + 1;
        used.set(s, n);
        if (n > 1) s = `${s}-${n}`;
        out.set(c, s);
    }
    return out;
}

/**
 * Lay out the index pages of one area.
 * @returns {{ pages: Array<{path, content}>, listedOn: Map<key, {path, crumbMd}> }}
 */
export function buildAreaIndex(mod, items, registry) {
    const area = mod.area;
    const pages = [];
    const listedOn = new Map();
    const indexPath = `${area}/index${PAGE_EXT}`;
    const tree = buildTree(items);

    const itemLine = (it, fromPath) => {
        const target = registry.get(it.m, it.t, it.id);
        let line = `- [${escapeMd(it.name)}](${pageHref(target.path)}) - ${code(it.id)}`;
        if (it.summary) line += ` - ${escapeMd(it.summary)}`;
        return line;
    };
    // Breadcrumb as Markdown: escaped labels joined by " > " (ASCII; joined after escaping so the
    // separator is not turned into ">").
    const crumbMd = (labels) => [mod.title, ...labels].map(escapeMd).join(' > ');

    function header(pagePath, labels, parentPath, count, extra) {
        const lines = [];
        if (!labels.length) {
            lines.push(`# ${escapeMd(mod.title)}`, '');
            if (mod.description) lines.push(escapeLineStart(escapeMd(mod.description)), '');
            lines.push(`${entries(count)}. Each entry has its own page; follow the links below.`);
            if (mod.indexNote) lines.push('', escapeLineStart(escapeMd(mod.indexNote)));
            lines.push('', `Up: [All areas](${pageHref(`index${PAGE_EXT}`)})`);
        } else {
            lines.push(`# ${crumbMd(labels)}${extra ? ' ' + escapeMd(extra) : ''}`, '');
            lines.push(`${entries(count)}.`);
            if (mod.indexNote) lines.push('', escapeLineStart(escapeMd(mod.indexNote)));
            const up = [`[${parentPath.labelMd}](${pageHref(parentPath.path)})`];
            if (parentPath.path !== indexPath) up.push(`[${escapeMd(mod.title)} index](${pageHref(indexPath)})`);
            up.push(`[All areas](${pageHref(`index${PAGE_EXT}`)})`);
            lines.push('', 'Up: ' + up.join(' | '));
        }
        return lines.join('\n');
    }

    /** Full inline listing of a subtree (headings per group level). */
    function inlineListing(node, pagePath, level) {
        const parts = [];
        const its = sortItems(node.items);
        if (its.length) parts.push(its.map(it => itemLine(it, pagePath)).join('\n'));
        for (const c of sortedChildren(node)) {
            const h = level <= 6 ? '#'.repeat(level) + ' ' + escapeMd(c.label) : `**${escapeMd(c.label)}**`;
            parts.push(`${h} (${formatInt(subtreeCount(c))})\n\n${inlineListing(c, pagePath, level + 1)}`);
        }
        return parts.join('\n\n');
    }

    function markListed(node, pagePath, labels) {
        for (const it of node.items) listedOn.set(itemKey(it.m, it.t, it.id), { path: pagePath, crumbMd: crumbMd(labels) });
        for (const c of node.children.values()) markListed(c, pagePath, [...labels, c.label]);
    }

    /** Split a sorted item list into chunks whose rendered lines (as HTML) fit the budget. */
    function chunk(its, pagePathFor, budget) {
        const chunks = [];
        let cur = [], size = 0;
        for (const it of its) {
            const l = liBytes(itemLine(it, pagePathFor(chunks.length + 1)));
            if (cur.length && size + l > budget) { chunks.push(cur); cur = []; size = 0; }
            cur.push(it); size += l;
        }
        if (cur.length) chunks.push(cur);
        return chunks;
    }

    function layout(node, pagePath, labels, parent, slugPath) {
        const count = subtreeCount(node);
        const head = header(pagePath, labels, parent, count);
        const full = `${head}\n\n${inlineListing(node, pagePath, 2)}\n`;
        if (finalPageBytes(pagePath, full) <= INDEX_TARGET_BYTES) {
            pages.push({ path: pagePath, content: full, kind: 'index' });
            markListed(node, pagePath, labels);
            return;
        }
        const body = [];
        const its = sortItems(node.items);
        const me = { labelMd: crumbMd(labels), path: pagePath };
        if (its.length) {
            const directBudget = INDEX_TARGET_BYTES - finalPageBytes(pagePath, head) - 1024 - 300 * node.children.size;
            const fits = its.reduce((s, it) => s + liBytes(itemLine(it, pagePath)), 0) <= directBudget;
            if (fits) {
                body.push((node.children.size ? '## Entries\n\n' : '') + its.map(it => itemLine(it, pagePath)).join('\n'));
                for (const it of its) listedOn.set(itemKey(it.m, it.t, it.id), { path: pagePath, crumbMd: crumbMd(labels) });
            } else {
                const base = slugPath.length ? `${area}/groups/${slugPath.join('.')}` : `${area}/groups/_all`;
                const partPath = (n) => `${base}.part-${n}${PAGE_EXT}`;
                // Budget for the item lines: target minus the page around them (template,
                // heading, "Up:" line; measured on an empty part page) minus a reserve.
                const frame = finalPageBytes(partPath(1), header(partPath(1), labels.length ? labels : ['Entries'], me, 0, '(part 99 of 99)'));
                const chunks = chunk(its, partPath, INDEX_TARGET_BYTES - frame - 512);
                const partLinks = [];
                chunks.forEach((c, i) => {
                    const p = partPath(i + 1);
                    const extra = `(part ${i + 1} of ${chunks.length})`;
                    const ph = header(p, labels.length ? labels : ['Entries'], me, c.length, extra);
                    pages.push({ path: p, content: `${ph}\n\n${c.map(it => itemLine(it, p)).join('\n')}\n`, kind: 'index' });
                    for (const it of c) listedOn.set(itemKey(it.m, it.t, it.id), { path: p, crumbMd: `${crumbMd(labels)} ${escapeMd(extra)}` });
                    partLinks.push(`- [Part ${i + 1}: ${escapeMd(c[0].name)} to ${escapeMd(c[c.length - 1].name)}](${pageHref(p)}) (${entries(c.length)})`);
                });
                body.push((node.children.size ? '## Entries\n\n' : '') + partLinks.join('\n'));
            }
        }
        if (node.children.size) {
            const slugs = childSlugs(node);
            const groupLines = [];
            for (const c of sortedChildren(node)) {
                const sp = [...slugPath, slugs.get(c)];
                const cp = `${area}/groups/${sp.join('.')}${PAGE_EXT}`;
                groupLines.push(`- [${escapeMd(c.label)}](${pageHref(cp)}) (${entries(subtreeCount(c))})`);
                layout(c, cp, [...labels, c.label], me, sp);
            }
            body.push((its.length ? '## Groups\n\n' : '') + groupLines.join('\n'));
        }
        pages.push({ path: pagePath, content: `${head}\n\n${body.join('\n\n')}\n`, kind: 'index' });
    }

    layout(tree, indexPath, [], null, []);
    return { pages, listedOn };
}

// ---------------------------------------------------------------------------
// Page helper handed to area modules' render()
// ---------------------------------------------------------------------------

export function makePage(pagePath, ctx) {
    const { registry, runtime } = ctx;
    const page = {
        path: pagePath,
        ctx,
        /** Absolute URL of the /ai/ page of (m, t, id), or null if that area is not implemented. */
        href(m, t, id) {
            const r = registry.get(m, t, id);
            return r ? pageHref(r.path) : null;
        },
        /**
         * Best display name for (m, t, id): the planned page name; for an area not loaded in
         * this run the text of the search_index name key (nk); else the text of the id used as
         * a localisation key (as SharedRender.techLink does for techs without data); else the
         * id. Never a raw localisation key.
         */
        nameOf(m, t, id) {
            const r = registry.get(m, t, id);
            if (r) return r.name;
            const e = registry.search(m, t, id);
            const loc = (e && e.nk ? runtime.locText(e.nk) : null) || runtime.locText(String(id));
            return loc || String(id);
        },
        /**
         * Markdown reference: "[Name](href) (`id`)" when the target page exists,
         * otherwise "Name (`id`)". When the name equals the id only the code span is shown.
         */
        ref(m, t, id, text) {
            const name = text || page.nameOf(m, t, id);
            const h = page.href(m, t, id);
            const idPart = code(id);
            if (h) return name === id ? `[${idPart}](${h})` : `[${escapeMd(name)}](${h}) (${idPart})`;
            return name === id ? idPart : `${escapeMd(name)} (${idPart})`;
        },
        /** HTML (as emitted by humanize.js etc.) -> Markdown, with event links resolved. */
        html(html, opts = {}) {
            return htmlToMarkdown(html, {
                resolveEvent: (id, text) => {
                    const h = page.href('events', 'event', id);
                    return h ? `[${escapeMd(text)}](${h})` : null;
                },
                resolveHref: (href, text) => {
                    if (/^https?:\/\//i.test(href)) return `[${escapeMd(text)}](${href.replace(/[\s()<>]/g, c => encodeURIComponent(c))})`;
                    if (/^[a-z0-9_-]+\.html/i.test(href)) return `[${escapeMd(text)}](${siteUrl(href)})`;
                    return null;
                },
                ...opts,
            });
        },
        /**
         * Humanize.humanizeBlock(block, label) rendered as Markdown. Where humanize.js prints
         * "[object Object]", the affected raw entries are appended in script form
         * (lib/objectfallback.mjs).
         */
        humanize(block, label, opts) {
            const html = runtime.Humanize.humanizeBlock(block, label);
            const md = page.html(html, opts);
            const raw = md ? objectFallback(runtime.Humanize, block, label, html) : '';
            return raw ? `${md}

${raw}` : md;
        },
        /** Generic output of every field not in handledKeys (see fallback.mjs). */
        remainingFields(obj, handledKeys, opts) {
            return renderRemainingFields(obj, handledKeys, page, opts);
        },
        siteUrl,
    };
    return page;
}

// ---------------------------------------------------------------------------
// Item page assembly (+ split into parts when too large)
// ---------------------------------------------------------------------------

const indentOf = (line) => /^ */.exec(line)[0].length;

/**
 * Split one "## " section that is larger than `budget` into pieces. Preferred cut: before a
 * line at indentation 0 (a top-level bullet, paragraph or "###" heading) outside code fences.
 * Every continuation piece starts with the section heading plus "(continued)", the current
 * "###" heading (continued) if any, and, when the cut had to fall inside a nested list, the
 * chain of parent bullets marked "(continued)", so the list restarts at the top level instead
 * of in deep indentation (which Markdown would read as a code block). A cut inside a code
 * fence closes the fence and reopens it in the next piece.
 */
function splitSection(sec, budget) {
    const lines = sec.split('\n');
    const heading = /^## /.test(lines[0]) ? lines[0] : null;
    const pieces = [];
    let cur = [];
    let curBytes = 0;
    let lastGood = -1;          // index in `cur` before which a clean cut is possible
    let fence = null;           // opening fence line while inside a code fence
    const contextFor = (allLines, upto, openFence, subHeading) => {
        const ctx = [];
        if (heading) ctx.push(`${heading} (continued)`, '');
        if (subHeading) ctx.push(`${subHeading} (continued)`, '');
        // Parent bullets of the first line of the next piece (only for a cut inside a list).
        const first = allLines[upto];
        if (first !== undefined && !openFence && indentOf(first) > 0) {
            const chain = [];
            let ind = indentOf(first);
            for (let k = upto - 1; k >= 0 && ind > 0; k--) {
                const l = allLines[k];
                if (!l.trim()) break;
                const li = indentOf(l);
                if (li < ind && /^ *- /.test(l)) { chain.unshift(`${l} *(continued)*`); ind = li; }
            }
            if (chain.length) ctx.push(...chain);
        }
        if (openFence) ctx.push(openFence);
        return ctx;
    };
    const all = lines;
    let base = 0;               // index in `all` of cur[0]
    for (let i = 0; i < all.length; i++) {
        const line = all[i];
        const lb = bytes(line) + 1;
        if (cur.length && curBytes + lb > budget) {
            let cut = lastGood > 0 ? lastGood : cur.length;
            const piece = cur.slice(0, cut);
            // Fence / sub-heading state at the cut.
            let f = null, sh = null;
            for (const l of all.slice(0, base + cut)) {
                if (/^```/.test(l)) f = f ? null : l;
                else if (!f && /^### /.test(l)) sh = l;
            }
            if (f) piece.push('```');
            pieces.push(piece.join('\n').trim());
            const ctx = contextFor(all, base + cut, f, sh);
            const rest = cur.slice(cut);
            base += cut;
            cur = [...ctx, ...rest];
            // Context lines are not part of `all`; keep `base` pointing at rest[0].
            base -= ctx.length;
            curBytes = cur.reduce((a, l) => a + bytes(l) + 1, 0);
            lastGood = -1;
        }
        if (/^```/.test(line)) fence = fence ? null : line;
        if (cur.length && !fence && indentOf(line) === 0 && line.trim() && !/^```/.test(line)) lastGood = cur.length;
        cur.push(line);
        curBytes += lb;
    }
    if (cur.length) pieces.push(cur.join('\n').trim());
    return pieces.filter(Boolean);
}

/**
 * Title, header list, body and footer of an item page; split into parts when the written HTML
 * would exceed ITEM_SPLIT_BYTES. The split works on Markdown lines with a Markdown byte budget;
 * the budget starts at the HTML target and is lowered (deterministically) until every part,
 * measured as the final HTML file (finalPageBytes), fits.
 */
export function assembleItemPages(mod, item, body, plannedPath, listed) {
    const indexPath = `${mod.area}/index${PAGE_EXT}`;
    const head = [];
    head.push(`- **Type:** ${escapeMd(item.typeLabel || mod.typeLabel || item.t)}`);
    head.push(`- **ID:** ${code(item.id)}`);
    if (listed) head.push(`- **Listed in:** [${listed.crumbMd}](${pageHref(listed.path)})`);
    if (item.humanUrl) {
        const u = siteUrl(item.humanUrl);
        head.push(`- **Interactive wiki page:** [${escapeMd(u)}](${u})`);
    }
    const footer = `---\n\n[${escapeMd(mod.title)} index](${pageHref(indexPath)}) | [All areas](${pageHref(`index${PAGE_EXT}`)})`;
    const title = `# ${escapeMd(item.name)}`;
    const trimmedBody = String(body || '').trim();
    const single = `${title}\n\n${head.join('\n')}\n\n${trimmedBody ? trimmedBody + '\n\n' : ''}${footer}\n`;
    if (finalPageBytes(plannedPath, single) <= ITEM_SPLIT_BYTES) return [{ path: plannedPath, content: single, kind: 'item' }];

    const sections = trimmedBody.split(/\n(?=## )/).map(x => x.trim()).filter(Boolean);
    const stemPath = plannedPath.slice(0, -PAGE_EXT.length);
    const partPath = (i) => (i === 0 ? plannedPath : `${stemPath}.part-${i + 1}${PAGE_EXT}`);

    /** Split at "## " section borders with a Markdown byte budget; an oversize section is split further (splitSection). */
    const splitWith = (budget) => {
        const pieces = [];
        for (const sec of sections) {
            if (bytes(sec) <= budget) pieces.push(sec);
            else pieces.push(...splitSection(sec, budget));
        }
        const chunks = [];
        let cur = '';
        for (const p of pieces) {
            if (cur && bytes(cur) + bytes(p) + 2 > budget) { chunks.push(cur); cur = ''; }
            cur += (cur ? '\n\n' : '') + p;
        }
        if (cur) chunks.push(cur);
        const n = chunks.length;
        const nav = 'Parts: ' + chunks.map((_, i) => `[${i + 1}](${pageHref(partPath(i))})`).join(' | ');
        return chunks.map((c, i) => {
            const p = partPath(i);
            const t = i === 0 ? `${title}` : `${title} (part ${i + 1} of ${n})`;
            const h = i === 0 ? `${head.join('\n')}\n\nThis entry is split into ${n} parts. ${nav}` : `Continuation of [${escapeMd(item.name)}](${pageHref(plannedPath)}). ${nav}`;
            return { path: p, content: `${t}\n\n${h}\n\n${c}\n\n${nav}\n\n${footer}\n`, kind: 'item' };
        });
    };

    // HTML is larger than its Markdown (tags, escaped "&", absolute hrefs; about 1.2-1.4x). The
    // Markdown budget starts at the HTML target minus a reserve; while a part's written HTML is
    // too large, the budget becomes the HTML target divided by the worst HTML/Markdown ratio
    // seen (and at least 512 bytes less than before). At most 8 rounds; a single line that is
    // too large on its own is left to check (b).
    let budget = ITEM_SPLIT_BYTES - 2048;
    let parts = splitWith(budget);
    for (let round = 0; round < 8; round++) {
        let worst = 0;
        for (const p of parts) {
            const h = finalPageBytes(p.path, p.content);
            if (h > ITEM_SPLIT_BYTES) worst = Math.max(worst, h / bytes(p.content));
        }
        if (!worst) break;
        budget = Math.min(budget - 512, Math.floor((ITEM_SPLIT_BYTES - 2048) / worst));
        parts = splitWith(budget);
    }
    return parts;
}
