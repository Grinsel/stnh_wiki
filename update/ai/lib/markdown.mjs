// Small Markdown helpers shared by the framework and the area modules.
// All functions take PLAIN text (no HTML) and return Markdown.

/**
 * Escape plain text for use inside a Markdown line.
 * Escapes \ ` * [ ] < > and underscores that are not inside a word
 * (intra-word underscores, as in ids like tech_lasers_1, are left alone).
 */
export function escapeMd(text) {
    if (text === null || text === undefined) return '';
    const s = String(text);
    let out = '';
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === '\\' || ch === '`' || ch === '*' || ch === '[' || ch === ']' || ch === '<' || ch === '>') {
            out += '\\' + ch;
        } else if (ch === '&' && ENTITY_AHEAD.test(s.slice(i, i + 40))) {
            out += '\\&';   // literal "&name;" must not be read as an HTML entity
        } else if (ch === '_') {
            const intraWord = i > 0 && i < s.length - 1 && ALNUM.test(s[i - 1]) && ALNUM.test(s[i + 1]);
            out += intraWord ? '_' : '\\_';
        } else {
            out += ch;
        }
    }
    return out;
}

const ALNUM = /[A-Za-z0-9]/;
const ENTITY_AHEAD = /^&(#[0-9]+|#x[0-9a-f]+|[a-z][a-z0-9]*);/i;

/** Escape a line that starts a paragraph or list item (block-level markers). */
export function escapeLineStart(line) {
    return line.replace(/^(\s*)(#|>|[-+]\s|\d+[.)]\s|={3,}|-{3,})/, '$1\\$2');
}

/** Plain text -> Markdown paragraphs; newlines in the text become paragraph breaks. */
export function paragraphs(text) {
    if (!text) return '';
    return String(text)
        .split(/\n\s*\n|\n/)
        .map(p => p.replace(/\s+/g, ' ').trim())
        .filter(Boolean)
        .map(p => escapeLineStart(escapeMd(p)))
        .join('\n\n');
}

/** Inline code span that survives backticks in the content. */
export function code(text) {
    const s = String(text ?? '');
    if (!s.includes('`')) return '`' + s + '`';
    const pad = s.startsWith('`') || s.endsWith('`') ? ' ' : '';
    return '``' + pad + s + pad + '``';
}

/** Markdown link with escaped text. `href` must already be URL-safe. */
export function link(text, href) {
    return `[${escapeMd(text)}](${href})`;
}

/** Thousands separator with a fixed format (no locale dependency). */
export function formatInt(n) {
    const s = String(Math.trunc(Number(n)));
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** Render a list of lines as "- " bullets (lines are already Markdown). */
export function bullets(lines, indent = 0) {
    const pad = '  '.repeat(indent);
    return lines.filter(l => l !== null && l !== undefined && l !== '').map(l => `${pad}- ${l}`).join('\n');
}

/**
 * Deterministic comparator: compares arrays element-wise; numbers numerically,
 * everything else by lower-cased code points, then by exact code points.
 * Never uses locale collation (output must be byte-identical across machines).
 */
export function compareKeys(a, b) {
    const A = Array.isArray(a) ? a : [a];
    const B = Array.isArray(b) ? b : [b];
    const n = Math.max(A.length, B.length);
    for (let i = 0; i < n; i++) {
        const x = A[i], y = B[i];
        if (x === y) continue;
        if (x === undefined) return -1;
        if (y === undefined) return 1;
        if (typeof x === 'number' && typeof y === 'number') return x - y;
        const xs = String(x), ys = String(y);
        const xl = xs.toLowerCase(), yl = ys.toLowerCase();
        if (xl !== yl) return xl < yl ? -1 : 1;
        if (xs !== ys) return xs < ys ? -1 : 1;
    }
    return 0;
}
