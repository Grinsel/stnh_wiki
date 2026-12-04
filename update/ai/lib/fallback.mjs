// Generic renderer for JSON fields an area module does not render itself.
// Guarantees that unknown or newly added data fields are never silently dropped:
// scalars become "- **Label:** value" lines, objects/arrays go through
// Humanize.humanizeBlock (the same engine as the human pages) and html2md.
import { escapeMd } from './markdown.mjs';

/** "is_reverse_engineerable" -> "Is reverse engineerable" */
export function fieldLabel(key) {
    const s = String(key).replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    return s ? s[0].toUpperCase() + s.slice(1) : String(key);
}

function isEmpty(v) {
    if (v === null || v === undefined || v === '') return true;
    if (Array.isArray(v)) return v.length === 0;
    if (typeof v === 'object') return Object.keys(v).length === 0;
    return false;
}

function scalarText(v) {
    if (typeof v === 'boolean') return v ? 'Yes' : 'No';
    return String(v);
}

/**
 * Render all fields of `obj` whose keys are not in `handledKeys`.
 * @param {object} obj           Raw JSON object of the item (or a sub-object).
 * @param {Iterable<string>} handledKeys Keys the area module rendered (or deliberately skipped).
 * @param {object} page          Page helper (needs page.humanize).
 * @param {object} [opts]
 * @param {string} [opts.title='Other data']  Heading for the scalar list.
 * @param {number} [opts.level=2]             Heading level.
 * @param {string} [opts.prefix='']           Prefix for field headings (e.g. "Unlock details: ").
 * @returns {string} Markdown ('' when nothing is left).
 */
export function renderRemainingFields(obj, handledKeys, page, opts = {}) {
    if (!obj || typeof obj !== 'object') return '';
    const handled = new Set(handledKeys || []);
    const level = opts.level || 2;
    const h = '#'.repeat(level);
    const prefix = opts.prefix || '';
    const scalars = [];
    const blocks = [];
    for (const [key, val] of Object.entries(obj)) {
        if (handled.has(key) || isEmpty(val)) continue;
        if (typeof val !== 'object') {
            scalars.push(`- **${escapeMd(prefix + fieldLabel(key))}:** ${escapeMd(scalarText(val))}`);
            continue;
        }
        const md = page.humanize(val, key);
        if (md) blocks.push(`${h} ${escapeMd(prefix + fieldLabel(key))}\n\n${md}`);
    }
    const parts = [];
    if (scalars.length) parts.push(`${h} ${escapeMd(opts.title || (prefix ? prefix.replace(/:\s*$/, '') : 'Other data'))}\n\n${scalars.join('\n')}`);
    parts.push(...blocks);
    return parts.join('\n\n');
}
