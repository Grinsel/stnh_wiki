// "[object Object]" fallback for page.humanize().
//
// js/humanize.js (shared with the human pages, not changed here) turns a few value shapes
// into the text "[object Object]": set_variable / check_variable with a block value,
// custom_tooltip_fail with a block, some lists. The human page shows the same text (its
// "{ }" toggle offers the raw code). Here, wherever the humanized text of a block contains
// "[object Object]", the affected entries are appended as a fenced code block in the game's
// script form, labelled as raw data, so no information is lost.
//
// One helper for every area (used by page.humanize in lib/site.mjs); modules do not add
// their own raw-JSON fallbacks.

export const OBJECT_OBJECT = '[object Object]';

const OPS = new Set(['>', '<', '>=', '<=', '!=', '==']);

function scalar(v) {
    if (v === null || v === undefined) return 'null';
    if (typeof v === 'string') return v === '' || /[\s{}=#"]/.test(v) ? JSON.stringify(v) : v;
    return String(v);
}

function isMap(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
}

/** One `key = value` entry (value scalar, comparison, map or list) at `indent`. */
function entryLines(key, val, indent, out) {
    const pad = '    '.repeat(indent);
    if (isMap(val)) {
        const ks = Object.keys(val);
        if (ks.length === 1 && OPS.has(ks[0]) && !(val[ks[0]] && typeof val[ks[0]] === 'object')) {
            out.push(`${pad}${key} ${ks[0]} ${scalar(val[ks[0]])}`);
            return;
        }
    }
    if (val !== null && typeof val === 'object') {
        const inner = [];
        blockLines(val, indent + 1, inner);
        if (!inner.length) { out.push(`${pad}${key} = { }`); return; }
        out.push(`${pad}${key} = {`, ...inner, `${pad}}`);
        return;
    }
    out.push(`${pad}${key} = ${scalar(val)}`);
}

/** Body lines of a block: a list of entries/values or a map of entries. */
function blockLines(block, indent, out) {
    const pad = '    '.repeat(indent);
    if (Array.isArray(block)) {
        for (const item of block) {
            if (isMap(item)) for (const [k, v] of Object.entries(item)) entryLines(k, v, indent, out);
            else if (Array.isArray(item)) { out.push(`${pad}{`); blockLines(item, indent + 1, out); out.push(`${pad}}`); }
            else out.push(pad + scalar(item));
        }
    } else if (isMap(block)) {
        for (const [k, v] of Object.entries(block)) entryLines(k, v, indent, out);
    } else {
        out.push(pad + scalar(block));
    }
}

/** A parsed PDX block (as in assets/*.json) back in script form ("key = { ... }"). */
export function toScript(block) {
    const out = [];
    blockLines(block, 0, out);
    return out.join('\n');
}

/**
 * Markdown to append after the humanized text of `block`, or '' when its HTML has no
 * "[object Object]". Only the top-level entries whose own humanized text contains it are
 * shown (the whole block if the problem cannot be narrowed down).
 * @param {object} Humanize  the runtime's Humanize
 * @param {*} block          the block passed to humanizeBlock
 * @param {string|null} label
 * @param {string} html      Humanize.humanizeBlock(block, label)
 */
export function objectFallback(Humanize, block, label, html) {
    if (!String(html || '').includes(OBJECT_OBJECT)) return '';
    let entries;
    if (Array.isArray(block)) entries = block;
    else if (isMap(block)) entries = Object.entries(block).map(([k, v]) => ({ [k]: v }));
    else entries = [block];
    let broken = entries.filter(it => String(Humanize.humanizeBlock([it], label)).includes(OBJECT_OBJECT));
    if (!broken.length) broken = entries;
    const script = toScript(broken).replace(/```/g, "'''");
    return `Raw data (game script form) of the ${broken.length === 1 ? 'entry' : 'entries'} shown above as "[object Object]" (the wiki's readable view cannot display ${broken.length === 1 ? 'this value' : 'these values'}):\n\n\`\`\`text\n${script}\n\`\`\``;
}
