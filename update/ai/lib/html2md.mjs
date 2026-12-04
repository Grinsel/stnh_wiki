// HTML -> Markdown for the small markup set emitted by js/humanize.js
// (see docs/HUMANIZE.md, "CSS-Klassen") plus a few generic tags.
//
// Block structure: every <div class="h-line"> (and any other block tag) becomes a
// bullet; <div class="condition"> nests its content one level below the line it belongs
// to (on the same level when its parent block has no text of its own, as in humanizeIf).
// Nested condition trees therefore come out as nested bullet lists. Entries humanize.js
// joins without a separator are split onto their own lines (see walk()). Inline classes:
//   strong/b, .h-label, .negation, .ai-never/.ai-boost/.ai-reduce -> **bold**
//   em/i, .h-behind-scenes                                       -> *italic*
//   .cond-join                                                   -> OR / AND (upper case, as the CSS shows it)
//   .unknown, code                                               -> `code`
//   .event-link[data-event-id]                                   -> link via opts.resolveEvent, else text
//   a[href]                                                      -> link via opts.resolveHref, else text
//   .mod-positive/.mod-negative/.ai-base/other span              -> plain text
// Entities are decoded; text is re-escaped for Markdown. No tag or entity survives.
import { escapeMd, escapeLineStart, code } from './markdown.mjs';

const VOID_TAGS = new Set(['br', 'img', 'hr', 'input', 'wbr']);
const BLOCK_TAGS = new Set(['div', 'p', 'li', 'ul', 'ol', 'table', 'tr', 'td', 'th', 'tbody', 'thead', 'section', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr']);

const NAMED_ENTITIES = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', times: '×',
    ndash: '–', mdash: '—', hellip: '…', rarr: '→', larr: '←',
    middot: '·', bull: '•', deg: '°', plusmn: '±', le: '≤', ge: '≥',
    laquo: '«', raquo: '»', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
};

export function decodeEntities(s) {
    return String(s).replace(/&(#[0-9]+|#x[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g, (m, body) => {
        if (body[0] === '#') {
            const cp = body[1] === 'x' || body[1] === 'X' ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
            return Number.isFinite(cp) && cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : m;
        }
        const v = NAMED_ENTITIES[body] ?? NAMED_ENTITIES[body.toLowerCase()];
        return v !== undefined ? v : m;
    });
}

function parseAttrs(src) {
    const attrs = {};
    const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
    let m;
    while ((m = re.exec(src))) {
        const v = m[3] ?? m[4] ?? m[5] ?? '';
        attrs[m[1].toLowerCase()] = decodeEntities(v);
    }
    return attrs;
}

/** Parse HTML into a tree of { tag, attrs, cls:Set, children } and { text } nodes. */
export function parseHtml(html) {
    const root = { tag: '#root', attrs: {}, cls: new Set(), children: [] };
    const stack = [root];
    const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
    let last = 0, m;
    const top = () => stack[stack.length - 1];
    while ((m = re.exec(html))) {
        if (m.index > last) top().children.push({ text: html.slice(last, m.index) });
        last = re.lastIndex;
        if (m[0].startsWith('<!--')) continue;
        const closing = m[1] === '/';
        const tag = m[2].toLowerCase();
        if (closing) {
            for (let i = stack.length - 1; i > 0; i--) {
                if (stack[i].tag === tag) { stack.length = i; break; }
            }
            continue;
        }
        const attrs = parseAttrs(m[3] || '');
        const node = { tag, attrs, cls: new Set((attrs.class || '').split(/\s+/).filter(Boolean)), children: [] };
        top().children.push(node);
        const selfClosing = /\/\s*$/.test(m[3] || '');
        if (!VOID_TAGS.has(tag) && !selfClosing) stack.push(node);
    }
    if (last < html.length) top().children.push({ text: html.slice(last) });
    return root;
}

/**
 * Split points inside one text node where humanize.js joined two entries' plain texts
 * without a separator ("The source existsThe source → Target exists",
 * "Amount: at least 250Has Energy Credits", "+10%The source exists"). Deliberately narrow:
 * only after "exists" / "is set" / a number, and only before a capitalised sentence start
 * that humanize uses for conditions; event ids, scripted names etc. never match.
 */
const TEXT_RUN_RE = /(?<=\bexists|\bis set|\d%?)(?=(?:The|Has|Target|Is|Any|None|Not|Owner|Can|All|Every) )/g;
function splitTextRuns(raw) {
    return String(raw).split(TEXT_RUN_RE);
}

function isBlock(node) {
    return node.tag && BLOCK_TAGS.has(node.tag);
}

/** Plain text content of a node (decoded, whitespace collapsed). */
function textOf(node) {
    if (node.text !== undefined) return decodeEntities(node.text);
    if (node.tag === 'br') return ' ';
    if (node.tag === 'img') return node.attrs.alt || '';
    return node.children.map(textOf).join('');
}

function wrap(inner, marker) {
    const m = inner.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m[2]) return inner;
    return m[1] + marker + m[2] + marker + m[3];
}

function renderInline(node, opts, style) {
    if (node.text !== undefined) return escapeMd(decodeEntities(node.text).replace(/\s+/g, ' '));
    const { tag, cls, attrs } = node;
    if (tag === 'br') return ' ';
    if (tag === 'img') return attrs.alt ? escapeMd(attrs.alt) : '';
    if (tag === 'code' || cls.has('unknown')) {
        const t = textOf(node).replace(/\s+/g, ' ').trim();
        return t ? code(t) : '';
    }
    const kids = (st) => node.children.map(c => (isBlock(c) ? renderInline({ tag: 'span', attrs: {}, cls: new Set(), children: c.children }, opts, st) : renderInline(c, opts, st))).join('');
    if (cls.has('event-link')) {
        const id = attrs['data-event-id'] || textOf(node).trim();
        const text = textOf(node).replace(/\s+/g, ' ').trim() || id;
        const md = opts.resolveEvent ? opts.resolveEvent(id, text) : null;
        return md || kids(style);
    }
    if (tag === 'a') {
        const md = attrs.href && opts.resolveHref ? opts.resolveHref(attrs.href, textOf(node).replace(/\s+/g, ' ').trim()) : null;
        return md || kids(style);
    }
    if (cls.has('cond-join')) {
        return ' ' + escapeMd(textOf(node).trim().toUpperCase()) + ' ';
    }
    const bold = tag === 'strong' || tag === 'b' || cls.has('h-label') || cls.has('negation')
        || cls.has('ai-never') || cls.has('ai-boost') || cls.has('ai-reduce');
    const italic = tag === 'em' || tag === 'i' || cls.has('h-behind-scenes');
    let inner = kids({ bold: style.bold || bold, italic: style.italic || italic });
    if (bold && !style.bold) inner = wrap(inner, '**');
    if (italic && !style.italic) {
        inner = wrap(inner, '*');
    }
    return inner;
}

/**
 * Convert HTML to Markdown.
 * @param {string} html
 * @param {object} [opts]
 * @param {(id:string, text:string)=>string|null} [opts.resolveEvent] Markdown for an event link, or null.
 * @param {(href:string, text:string)=>string|null} [opts.resolveHref] Markdown for an <a href>, or null.
 * @param {number} [opts.baseDepth=0] Indent level of the outermost bullets.
 * @returns {string} A plain line (when the HTML had no block structure and one line)
 *                   or a nested bullet list.
 */
export function htmlToMarkdown(html, opts = {}) {
    if (!html) return '';
    const root = parseHtml(String(html));
    const lines = [];
    let sawBlock = false;

    /**
     * @param children  child nodes of one block
     * @param depth     bullet depth of this block's own text
     * @param parent    the block node itself (null for the root)
     */
    function walk(children, depth, parent) {
        let inline = '';
        let ownLine = false;   // this block has emitted a line of its own text
        let prev = null;       // kind of the previous sibling: 'text' | 'inline' | null
        const flush = () => {
            const t = inline.replace(/[ \t\r\n]+/g, ' ').trim();
            if (t) { lines.push({ depth, text: t }); ownLine = true; }
            inline = '';
            prev = null;
        };
        const hasText = () => inline.trim() !== '';
        for (const node of children) {
            if (node.text !== undefined) {
                const raw = node.text;
                // "...</strong>Has Influence" / "+10 Unity</span>Multiplier: ...": a closing inline
                // element directly followed by a capitalised word = two humanize entries run together.
                if (prev === 'inline' && hasText() && /^[A-Z]/.test(decodeEntities(raw))) flush();
                const segs = splitTextRuns(raw);
                segs.forEach((seg, i) => {
                    if (i > 0) flush();
                    inline += renderInline({ text: seg }, opts, {});
                });
                if (raw.trim()) prev = 'text';
                else if (raw) prev = 'space';
                continue;
            }
            if (node.tag === 'br' || node.tag === 'hr') { flush(); continue; }
            if (isBlock(node)) {
                sawBlock = true;
                flush();
                const nests = node.cls.has('condition') || node.tag === 'ul' || node.tag === 'ol' || node.tag === 'blockquote'
                    || (node.cls.has('h-line') && parent && parent.cls && parent.cls.has('h-line'));
                // A nesting block belongs to the line of its parent block; when the parent has no
                // text of its own (e.g. the "If ... / Then do:" parts of humanizeIf), it stays on
                // the parent's level instead of hanging under the previous, unrelated bullet.
                walk(node.children, nests && ownLine ? depth + 1 : depth, node);
                prev = null;
                continue;
            }
            // Sibling inline entries that humanize.js joins without a separator: a modifier value
            // span directly after another element ("+1000 Alloys+50 Influence"), or a block label
            // directly after text ("The owner existsAny one of:"). Each starts its own line.
            if (hasText()) {
                const isMod = node.cls.has('mod-positive') || node.cls.has('mod-negative');
                const isLabel = node.cls.has('h-label');
                if ((isMod && prev === 'inline') || (isLabel && (prev === 'inline' || prev === 'text') && !/\s$/.test(inline))) flush();
            }
            inline += renderInline(node, opts, {});
            prev = node.cls.has('h-label') ? 'label' : 'inline';
        }
        flush();
    }
    walk(root.children, 0, null);

    if (!lines.length) return '';
    if (!sawBlock && lines.length === 1) return escapeLineStart(lines[0].text);

    // Normalise depths so every line is at most one level deeper than the one above
    // (otherwise Markdown turns over-indented bullets into code blocks).
    const base = opts.baseDepth || 0;
    let prev = -1;
    const out = [];
    for (const l of lines) {
        const d = Math.min(Math.max(l.depth, 0), prev + 1);
        prev = d;
        out.push('  '.repeat(d + base) + '- ' + escapeLineStart(l.text));
    }
    return out.join('\n');
}
