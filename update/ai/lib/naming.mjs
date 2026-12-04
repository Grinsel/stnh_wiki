// File-name rules for /ai/ pages. See update/ai/README.md, "Naming rules".
import crypto from 'node:crypto';

const WINDOWS_RESERVED = /^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i;

/** Names an item page may never take inside an area directory. */
const RESERVED_STEMS = new Set(['index', 'groups']);

/**
 * id -> base file stem (without ".html"). Keeps A-Z a-z 0-9 . _ - ; every other
 * character becomes "_". A leading/trailing dot becomes "_", reserved names
 * (index, groups, Windows device names) get a trailing "_".
 */
export function baseStem(id) {
    let s = String(id).replace(/[^A-Za-z0-9._-]/g, '_');
    s = s.replace(/^\./, '_').replace(/\.$/, '_');
    if (!s) s = '_';
    if (s.length > 150) s = s.slice(0, 150);
    const lower = s.toLowerCase();
    if (RESERVED_STEMS.has(lower) || WINDOWS_RESERVED.test(lower.split('.')[0])) s += '_';
    return s;
}

/** Short stable hash of an item identity, used to break collisions. */
export function identityHash(m, t, id) {
    return crypto.createHash('sha1').update(`${m}\u0000${t}\u0000${id}`).digest('hex').slice(0, 8);
}

/**
 * Assign stems for all items of one area. Items whose base stems collide
 * case-insensitively ALL get "~<hash8>" appended, so the result does not
 * depend on input order. Returns Map(key -> stem) with key = `${m}|${t}|${id}`.
 */
export function assignStems(items) {
    const groups = new Map();
    for (const it of items) {
        const base = baseStem(it.id);
        const k = base.toLowerCase();
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push({ it, base });
    }
    const out = new Map();
    for (const list of groups.values()) {
        for (const { it, base } of list) {
            const stem = list.length > 1 ? `${base}~${identityHash(it.m, it.t, it.id)}` : base;
            out.set(itemKey(it.m, it.t, it.id), stem);
        }
    }
    return out;
}

export function itemKey(m, t, id) {
    return `${m}|${t}|${id}`;
}

/** Group label -> slug for index page file names (lower case, a-z 0-9 -). */
export function groupSlug(label) {
    const s = String(label).toLowerCase()
        .normalize('NFKD').replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return s || 'group';
}
