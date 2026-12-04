// Shared helpers for the empires / traits / megastructures / relics / anomalies /
// archaeology area modules. Files starting with "_" are not discovered as areas.
import { escapeMd, paragraphs, code, bullets, formatInt } from '../lib/markdown.mjs';

/** UI label exactly as the human page shows it (js/ui-strings.js via I18n.ui). */
export function ui(ctx, key) {
    return ctx.I18n.ui(key);
}

/** Localised text for a key, or '' when the key has no text (ctx.loc). */
export function loc(ctx, key) {
    return ctx.loc(key) || '';
}

/** Multi-line localised text (I18n.tMultiline, as the human detail panels use), '' if missing. */
export function locMulti(ctx, key) {
    return ctx.locMultiline(key) || '';
}

/** First non-empty multi-line localisation among several candidate keys; returns { key, text }. */
export function firstLoc(ctx, keys) {
    for (const k of keys) {
        const t = locMulti(ctx, k);
        if (t) return { key: k, text: t };
    }
    return null;
}

const PLACEHOLDER_NAME = /^\s*(%[^%]*%|\$([A-Za-z0-9_.|]+)\$|\[[^\]]*\])\s*$/;

/**
 * Display name like the page computes it (`primary` = I18n.t(name_key) || ... || id),
 * but a localisation that is only a placeholder or dynamic text ("%N/C%", "$ART$",
 * "[triggered_imperial_name]") is replaced: "$KEY$" by the text of KEY if the loaded
 * localisation has it, otherwise by the id. Returns { name, rawName } (rawName set
 * only when replaced, for a note on the page).
 */
export function displayName(ctx, primary, id) {
    const raw = primary || id;
    const m = PLACEHOLDER_NAME.exec(raw);
    if (!m) return { name: raw, rawName: null };
    const inner = m[2] ? loc(ctx, m[2]) : '';
    return { name: inner && !PLACEHOLDER_NAME.test(inner) ? inner : id, rawName: raw };
}

/** Note line for pages whose localised name was a placeholder (see displayName). */
export function nameNote(item) {
    if (!item.rawName) return '';
    return `Note: the game's localisation gives this entry the name ${code(item.rawName)} (a placeholder or text filled in by the game at runtime), which the interactive wiki shows as is; this page uses ${item.name === item.id ? 'the ID' : escapeMd(item.name)} as its title.`;
}

/** True when a localised text is only such a placeholder. */
export function isPlaceholderText(s) {
    return PLACEHOLDER_NAME.test(String(s || ''));
}

/** "Label: value" bullet line (value already Markdown). */
export function kv(label, valueMd) {
    return `**${escapeMd(label)}:** ${valueMd}`;
}

/** Scalar data value as Markdown text; booleans as Yes/No. */
export function scalar(v) {
    if (v === true) return 'Yes';
    if (v === false) return 'No';
    if (typeof v === 'number') return escapeMd(Number.isInteger(v) && Math.abs(v) >= 10000 ? formatInt(v) : String(v));
    return escapeMd(String(v));
}

/** "Localised name (`id`)" or just "`id`" when the id has no localisation. */
export function namedId(ctx, id, name) {
    const n = name !== undefined ? name : loc(ctx, id);
    return n && n !== id ? `${escapeMd(n)} (${code(id)})` : code(id);
}

/** A "## Title" section with a humanized block, or '' when the block is empty. */
export function humanSection(page, title, block, label, level = 2) {
    if (isEmpty(block)) return '';
    const md = page.humanize(block, label);
    if (!md) return '';
    return `${'#'.repeat(level)} ${escapeMd(title)}\n\n${md}`;
}

export function isEmpty(v) {
    if (v === null || v === undefined || v === '') return true;
    if (Array.isArray(v)) return v.length === 0;
    if (typeof v === 'object') return Object.keys(v).length === 0;
    return false;
}

/**
 * Weight blocks (weight, ai_weight, spawn_chance, ...): the human page shows the
 * Humanize summary form. That summary drops the conditions of "add" modifiers and of
 * factor modifiers without conditions (js/humanize.js humanizeAiWeight), so when such
 * an entry is present the full block is added underneath, humanized without the
 * weight label (same engine, nothing invented).
 */
export function weightSection(page, title, block, label, level = 2) {
    if (isEmpty(block)) return '';
    const summary = page.humanize(block, label);
    const h = '#'.repeat(level);
    const parts = [];
    if (summary) parts.push(summary);
    if (weightSummaryDropsConditions(block)) {
        const full = page.humanize(block, null);
        if (full) parts.push(`Full definition (the summary above omits the conditions of some entries):\n\n${full}`);
    }
    if (!parts.length) return '';
    return `${h} ${escapeMd(title)}\n\n${parts.join('\n\n')}`;
}

function weightSummaryDropsConditions(block) {
    const items = Array.isArray(block) ? block : (block && typeof block === 'object' ? Object.entries(block).map(([k, v]) => ({ [k]: v })) : []);
    for (const it of items) {
        if (!it || typeof it !== 'object') continue;
        const keys = Object.keys(it);
        if (keys.length !== 1 || keys[0] !== 'modifier' || !Array.isArray(it.modifier)) continue;
        let hasAdd = false, hasFactor = false, conds = 0;
        for (const sub of it.modifier) {
            if (!sub || typeof sub !== 'object') continue;
            const sk = Object.keys(sub);
            if (sk.length === 1 && sk[0] === 'add') hasAdd = true;
            else if (sk.length === 1 && sk[0] === 'factor') hasFactor = true;
            else conds++;
        }
        if ((hasAdd && conds) || (hasFactor && !conds) || (!hasAdd && !hasFactor)) return true;
    }
    return false;
}

/** Description section from localisation (plain text paragraphs). */
export function descriptionSection(ctx, title, text, note) {
    if (!text || isPlaceholderText(text)) return '';
    return `## ${escapeMd(title)}\n\n${note ? escapeMd(note) + '\n\n' : ''}${paragraphs(text)}`;
}

/** Bullet list section; returns '' for no lines. */
export function listSection(title, lines, intro, level = 2) {
    const ls = (lines || []).filter(Boolean);
    if (!ls.length) return '';
    return `${'#'.repeat(level)} ${escapeMd(title)}\n\n${intro ? intro + '\n\n' : ''}${bullets(ls)}`;
}

/** Deterministic string comparator (code points, case-insensitive first). */
export function cmpStr(a, b) {
    const al = String(a).toLowerCase(), bl = String(b).toLowerCase();
    if (al !== bl) return al < bl ? -1 : 1;
    return a < b ? -1 : a > b ? 1 : 0;
}

/**
 * Event reference with its direct follow-up events from assets/relationships.json
 * ("triggers"), one level deep, so a reader sees where an outcome leads.
 */
export function eventWithFollowUps(page, relationships, eventId, prefix, suffix) {
    let line = (prefix || '') + page.ref('events', 'event', eventId) + (suffix || '');
    const rel = relationships && relationships[eventId];
    const next = rel && Array.isArray(rel.triggers) ? rel.triggers : [];
    if (next.length) line += ` - leads to: ${next.map(id => page.ref('events', 'event', id)).join(', ')}`;
    return line;
}

/** Collect every value of `key` anywhere inside a parsed PDX block (deterministic order). */
export function collectKey(block, key, out = []) {
    if (Array.isArray(block)) for (const x of block) collectKey(x, key, out);
    else if (block && typeof block === 'object') {
        for (const [k, v] of Object.entries(block)) {
            if (k === key && (typeof v === 'string' || typeof v === 'number')) out.push(String(v));
            else collectKey(v, key, out);
        }
    }
    return out;
}

/** Unique, stable-order copy of a list. */
export function uniq(list) {
    const seen = new Set();
    const out = [];
    for (const x of list) if (!seen.has(x)) { seen.add(x); out.push(x); }
    return out;
}

/** Human-readable file group label: "01_species_traits_habitability.txt" -> "Species traits habitability". */
export function fileGroupLabel(sourceFile) {
    let s = String(sourceFile || '').replace(/\.txt$/i, '').replace(/^\d+_/, '');
    const sth = /^STH_/i.test(s);
    s = s.replace(/^STH_/i, '').replace(/_/g, ' ').trim();
    if (!s) return 'Other';
    s = s[0].toUpperCase() + s.slice(1);
    return sth ? `STNH: ${s}` : s;
}

export { escapeMd, paragraphs, code, bullets, formatInt };
