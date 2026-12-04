// ASCII-only typography for every generated file (pages, llms.txt, robots.txt, sitemap.xml).
//
// Why: a chatbot that fetches a page from a host that sends no charset decodes UTF-8 as
// Latin-1/Windows-1252 and sees three garbage characters instead of a dash. The generator's own structure is
// ASCII already; this pass also maps typographic punctuation that comes from game text and
// from js/humanize.js / js/ui-strings.js (arrows, curly quotes, ...). Real letters (e, u, o
// with accents and umlauts) are NOT touched; they stay UTF-8.
//
// Code points are written as numbers so this file stays ASCII and is not changed by editors
// or tools that turn escape sequences into characters.

/** Simple one-to-one replacements: code point -> ASCII text. */
const SIMPLE = new Map([
    // dashes and minus (em dash / horizontal bar are handled separately, see below)
    [0x2010, '-'], [0x2011, '-'], [0x2012, '-'], [0x2013, '-'], [0x2212, '-'],
    // single quotes, apostrophe-like accents, primes
    [0x2018, "'"], [0x2019, "'"], [0x201A, "'"], [0x201B, "'"], [0x00B4, "'"], [0x2032, "'"],
    // double quotes, guillemets
    [0x201C, '"'], [0x201D, '"'], [0x201E, '"'], [0x201F, '"'], [0x2033, '"'], [0x00AB, '"'], [0x00BB, '"'],
    // ellipsis
    [0x2026, '...'],
    // single angle quotes (breadcrumb style)
    [0x2039, '<'], [0x203A, '>'],
    // separators and bullets
    [0x00B7, '|'], [0x2022, '-'],
    // arrows
    [0x2192, '->'], [0x2190, '<-'], [0x2194, '<->'], [0x21D2, '=>'], [0x21D0, '<='], [0x21D4, '<=>'],
    // math
    [0x00D7, 'x'], [0x2264, '<='], [0x2265, '>='], [0x00B1, '+/-'], [0x2260, '!='],
    // spaces
    [0x00A0, ' '], [0x2007, ' '], [0x2009, ' '], [0x200A, ' '], [0x202F, ' '],
    // invisible characters (zero width, direction marks, BOM)
    [0x200B, ''], [0x200C, ''], [0x200D, ''], [0x200E, ''], [0x200F, ''], [0x2060, ''], [0xFEFF, ''],
]);

const EM_DASHES = [0x2014, 0x2015];

/** Every character the output must not contain (the keys of SIMPLE plus the em dashes). */
export const BANNED_CODE_POINTS = [...SIMPLE.keys(), ...EM_DASHES].sort((a, b) => a - b);

const charClass = (points) => '[' + points.map(p => '\\u' + p.toString(16).padStart(4, '0')).join('') + ']';
const SIMPLE_RE = new RegExp(charClass([...SIMPLE.keys()]), 'g');
const EM_RE = new RegExp(charClass(EM_DASHES), 'g');
export const BANNED_RE = new RegExp(charClass(BANNED_CODE_POINTS));
const LINE_START_RE = /^[ \t]*(?:(?:[-+*]|\d+[.)])[ \t]+)?$/;

/**
 * Replace typographic punctuation by ASCII. Em dash / horizontal bar becomes " - " with
 * spacing normalised (no doubled spaces); at the start of a line it becomes "-- " so it can
 * never turn the line into a Markdown list item. Idempotent; output never matches BANNED_RE.
 */
export function asciiTypography(text) {
    let s = String(text);
    if (!BANNED_RE.test(s)) return s;
    s = s.replace(EM_RE, (m, offset, str) => {
        const prev = offset > 0 ? str[offset - 1] : '\n';
        const next = offset + 1 < str.length ? str[offset + 1] : '\n';
        const right = /[ \t\n]/.test(next) ? '' : ' ';
        // Nothing but indentation or a list marker before it on this line: a single "-" here
        // would start a (nested) Markdown list item.
        const lineStart = str.lastIndexOf('\n', offset - 1) + 1;
        if (LINE_START_RE.test(str.slice(lineStart, offset))) return `${/[ \t]/.test(prev) || prev === '\n' ? '' : ' '}--${right}`;
        const left = /[ \t]/.test(prev) ? '' : ' ';
        return `${left}-${right}`;
    });
    return s.replace(SIMPLE_RE, (ch) => SIMPLE.get(ch.codePointAt(0)));
}

/** Human-readable list of the banned characters for messages. */
export function describeCodePoint(ch) {
    return `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`;
}
