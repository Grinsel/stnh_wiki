// Markdown -> HTML for the /ai/ mirror (no dependencies).
//
// The mirror is still produced as Markdown by the area modules and the framework (lib/site.mjs,
// lib/html2md.mjs, ...). This converter is the last step before writing: it turns exactly the
// Markdown dialect the generator emits into simple, semantic HTML with real <a href> links.
// Inventory of that dialect (measured on the full output, 04.12.; see update/ai/README.md):
//
//   blocks (always separated by blank lines)
//     "# " .. "###### " heading (one line)       -> <h1> .. <h6>
//     paragraph (one or more lines)              -> <p> (inner line breaks kept as "\n")
//     "- " bullets, nested by 2 spaces per level -> <ul><li> (nested <ul> inside the parent <li>)
//     "1. " ordered items (top level only)       -> <ol><li>
//     "---"                                      -> <hr>
//     "```text" ... "```" fence (column 0)       -> <pre><code> (content verbatim, escaped)
//   inline
//     \x  backslash escape of ASCII punctuation  -> literal x
//     `code`, ``code with ` inside``             -> <code>
//     **bold**, *italic*, ***both***             -> <strong>, <em> (properly nested)
//     [text](absolute-url)                       -> <a href="url">text</a>
//     "\1. " at the start of a line (escapeLineStart) -> literal "1. "
//   everything else is literal text, also a balanced "[...]" that is not a link (CommonMark);
//   & < > are always escaped (and " in attributes).
//
// Anything outside this dialect (an unmatched "*" or "`", a "[" without "]", a stray "]", a
// malformed link target, a list that does not start at the top level, an indentation jump, a
// lazy continuation line, an unclosed fence) is still
// converted in a safe way (as literal text), but reported in `issues`; check (d) turns every
// issue into an error, so the dialect cannot drift silently.
//
// The HTML is laid out for naive tag stripping: every block and every <li> starts its own line,
// a nested list starts on the line of its parent item and its items are indented by two spaces
// per level (like the Markdown), the closing tags of a nested list follow its last item on the
// same line. Stripping all tags therefore leaves the same lines and indentation as the Markdown,
// minus the "- " markers.

const ASCII_PUNCT = /[!-\/:-@\[-`{-~]/;

export function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, '&quot;');
}

// ---------------------------------------------------------------------------
// Inline
// ---------------------------------------------------------------------------

/**
 * Tokenise one inline text into a flat token list (text, code, delim, link) with links
 * already resolved recursively. Emphasis delimiters are resolved afterwards (resolveEmphasis).
 */
function tokenize(s, issues) {
    let i = 0;

    function seq(inLink) {
        const toks = [];
        let buf = '';
        const flush = () => { if (buf) { toks.push({ t: 'text', v: buf }); buf = ''; } };
        while (i < s.length) {
            const ch = s[i];
            // escapeLineStart() writes "\1. " for text that would start an ordered list; the
            // backslash before a digit is the generator's escape there (not literal).
            if (ch === '\\' && (i === 0 || s[i - 1] === '\n')) {
                const m = /^\\(\d+[.)])(?=\s|$)/.exec(s.slice(i, i + 16));
                if (m) { buf += m[1]; i += m[0].length; continue; }
            }
            if (ch === '\\' && i + 1 < s.length && ASCII_PUNCT.test(s[i + 1])) {
                buf += s[i + 1];
                i += 2;
                continue;
            }
            if (ch === '`') {
                let n = 1;
                while (s[i + n] === '`') n++;
                let j = i + n, close = -1;
                while (j < s.length) {
                    if (s[j] === '`') {
                        let m = 1;
                        while (s[j + m] === '`') m++;
                        if (m === n) { close = j; break; }
                        j += m;
                    } else j++;
                }
                if (close < 0) {
                    issues.push(`unmatched backtick in ${JSON.stringify(s.slice(Math.max(0, i - 30), i + 30))}`);
                    buf += s.slice(i, i + n);
                    i += n;
                    continue;
                }
                let content = s.slice(i + n, close).replace(/\n/g, ' ');
                if (content.length >= 2 && content[0] === ' ' && content[content.length - 1] === ' ' && content.trim()) content = content.slice(1, -1);
                flush();
                toks.push({ t: 'code', v: content });
                i = close + n;
                continue;
            }
            if (ch === '*') {
                let n = 1;
                while (s[i + n] === '*') n++;
                flush();
                toks.push({ t: 'delim', n });
                i += n;
                continue;
            }
            if (ch === '[') {
                const save = i;
                i++;
                const inner = seq(true);
                if (inner.closed && s[i] === '(') {
                    const end = s.indexOf(')', i + 1);
                    const url = end < 0 ? '' : s.slice(i + 1, end);
                    if (url && !/\s/.test(url)) {
                        flush();
                        toks.push({ t: 'link', href: url, toks: inner.toks });
                        i = end + 1;
                        continue;
                    }
                    issues.push(`malformed link target in ${JSON.stringify(s.slice(save, save + 80))}`);
                }
                if (inner.closed) {
                    // A balanced "[...]" that is not a link is literal text, as in CommonMark
                    // (e.g. the generator's own "[object Object]" note).
                    flush();
                    toks.push({ t: 'text', v: '[' }, ...inner.toks, { t: 'text', v: ']' });
                    continue;
                }
                issues.push(`"[" without a closing "]" in ${JSON.stringify(s.slice(save, save + 60))}`);
                i = save + 1;
                buf += '[';
                continue;
            }
            if (ch === ']') {
                if (inLink) {
                    i++;
                    flush();
                    return { toks, closed: true };
                }
                issues.push(`unmatched "]" in ${JSON.stringify(s.slice(Math.max(0, i - 40), i + 20))}`);
            }
            buf += ch;
            i++;
        }
        flush();
        return { toks, closed: false };
    }

    return seq(false).toks;
}

/**
 * Turn delimiter tokens into properly nested strong/em nodes. Every unescaped "*" in the
 * dialect is an emphasis marker (escapeMd escapes literal ones), so a simple stack suffices:
 * a run closes what is open on top (** then *), the rest opens (*** = em around strong, the
 * order html2md's wrap() produces). Unclosed markers become literal text and an issue.
 */
function resolveEmphasis(toks, issues) {
    const rootKids = [];
    const stack = [{ marker: 0, kids: rootKids }];
    const top = () => stack[stack.length - 1];
    const open = (marker) => stack.push({ marker, kids: [] });
    const close = () => {
        const f = stack.pop();
        top().kids.push({ t: f.marker === 2 ? 'strong' : 'em', kids: f.kids });
    };
    for (const tk of toks) {
        if (tk.t === 'link') { top().kids.push({ t: 'link', href: tk.href, kids: resolveEmphasis(tk.toks, issues) }); continue; }
        if (tk.t !== 'delim') { top().kids.push(tk); continue; }
        let n = tk.n;
        if (n > 3) {
            issues.push(`run of ${n} "*"`);
            top().kids.push({ t: 'text', v: '*'.repeat(n) });
            continue;
        }
        // "**" on an open "*" opens bold inside the italic ("*a **b** c*"); a run of 1 or 3
        // closes the italic.
        while (n > 0) {
            const m = top().marker;
            if (m === 2 && n >= 2) { close(); n -= 2; }
            else if (m === 1 && n !== 2) { close(); n -= 1; }
            else break;
        }
        if (n === 3) { open(1); open(2); }
        else if (n === 2) open(2);
        else if (n === 1) open(1);
    }
    while (stack.length > 1) {
        const f = stack.pop();
        issues.push(`unclosed "${'*'.repeat(f.marker)}"`);
        top().kids.push({ t: 'text', v: '*'.repeat(f.marker) }, ...f.kids);
    }
    return rootKids;
}

function parseInline(s, issues) {
    return resolveEmphasis(tokenize(String(s), issues), issues);
}

function nodesToHtml(nodes) {
    let out = '';
    for (const n of nodes) {
        switch (n.t) {
            case 'text': out += escapeHtml(n.v); break;
            case 'code': out += `<code>${escapeHtml(n.v)}</code>`; break;
            case 'strong': out += `<strong>${nodesToHtml(n.kids)}</strong>`; break;
            case 'em': out += `<em>${nodesToHtml(n.kids)}</em>`; break;
            case 'link': out += `<a href="${escapeAttr(n.href)}">${nodesToHtml(n.kids)}</a>`; break;
            default: throw new Error(`mdhtml: unknown node ${n.t}`);
        }
    }
    return out;
}

function nodesToText(nodes) {
    let out = '';
    for (const n of nodes) out += n.t === 'text' || n.t === 'code' ? n.v : nodesToText(n.kids);
    return out;
}

/** Inline Markdown (one line or paragraph) -> HTML. */
export function inlineToHtml(s, issues = []) {
    return nodesToHtml(parseInline(s, issues));
}

/** Inline Markdown -> plain text (escapes resolved, markers dropped; NOT HTML-escaped). */
export function inlineToText(s, issues = []) {
    return nodesToText(parseInline(s, issues));
}

// ---------------------------------------------------------------------------
// Blocks
// ---------------------------------------------------------------------------

const FENCE_OPEN_RE = /^```(.*)$/;
const FENCE_CLOSE_RE = /^```[ \t]*$/;
const HEADING_RE = /^(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/;
const HR_RE = /^---[ \t]*$/;
const BULLET_RE = /^( *)-(?: (.*))?$/;
const ORDERED_RE = /^(\d{1,9})\. (.*)$/;

function isBlockStart(l) {
    return FENCE_OPEN_RE.test(l) || HEADING_RE.test(l) || HR_RE.test(l) || BULLET_RE.test(l) || ORDERED_RE.test(l);
}

/** Bullet lines -> nested list HTML (see the layout note at the top). */
function renderBulletList(items, issues) {
    // items: [{ indent, text }] in order. Build a tree with depth = indent / 2.
    const root = { kids: [] };
    const path = [root];          // path[d] = node whose kids hold depth-d items
    let prev = -1;
    for (const it of items) {
        if (it.indent % 2) issues.push(`odd list indentation (${it.indent} spaces): ${JSON.stringify(it.text.slice(0, 60))}`);
        let d = Math.floor(it.indent / 2);
        if (d > prev + 1) {
            issues.push(`list indentation jumps from level ${prev} to ${d}: ${JSON.stringify(it.text.slice(0, 60))}`);
            d = prev + 1;
        }
        const node = { text: it.text, kids: [] };
        path[d].kids.push(node);
        path.length = d + 1;
        path.push(node);
        prev = d;
    }
    const render = (nodes, depth) => {
        const pad = '  '.repeat(depth);
        return nodes.map((n, idx) => {
            let s = `${pad}<li>${inlineToHtml(n.text, issues)}`;
            if (n.kids.length) s += `<ul>\n${render(n.kids, depth + 1)}</ul>`;
            s += '</li>';
            return s + (idx === nodes.length - 1 && depth > 0 ? '' : '\n');
        }).join('');
    };
    return `<ul>\n${render(root.kids, 0)}</ul>`;
}

/**
 * Convert one page of generator Markdown to HTML (the content of <main>).
 * @param {string} md
 * @param {string[]} [issues]  receives a message for every construct outside the dialect
 * @returns {string} HTML, blocks separated by a blank line, ending with "\n"
 */
export function markdownToHtml(md, issues = []) {
    const lines = String(md).replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let i = 0;
    while (i < lines.length) {
        const l = lines[i];
        if (!l.trim()) { i++; continue; }
        let m;
        if ((m = FENCE_OPEN_RE.exec(l))) {
            const body = [];
            i++;
            while (i < lines.length && !FENCE_CLOSE_RE.test(lines[i])) body.push(lines[i++]);
            if (i >= lines.length) issues.push('unclosed code fence');
            else i++;
            out.push(`<pre><code>${escapeHtml(body.join('\n'))}</code></pre>`);
            continue;
        }
        if ((m = HEADING_RE.exec(l))) {
            const n = m[1].length;
            out.push(`<h${n}>${inlineToHtml(m[2] || '', issues)}</h${n}>`);
            i++;
            continue;
        }
        if (HR_RE.test(l)) {
            out.push('<hr>');
            i++;
            continue;
        }
        if (BULLET_RE.test(l)) {
            const items = [];
            while (i < lines.length && (m = BULLET_RE.exec(lines[i])) && !HR_RE.test(lines[i])) {
                items.push({ indent: m[1].length, text: m[2] || '' });
                i++;
            }
            if (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) issues.push(`text line directly after a list (lazy continuation): ${JSON.stringify(lines[i].slice(0, 60))}`);
            out.push(renderBulletList(items, issues));
            continue;
        }
        if ((m = ORDERED_RE.exec(l))) {
            const first = Number(m[1]);
            let expect = first;
            const lis = [];
            while (i < lines.length && (m = ORDERED_RE.exec(lines[i]))) {
                if (Number(m[1]) !== expect) issues.push(`ordered list numbering ${m[1]} where ${expect} was expected`);
                expect++;
                lis.push(`<li>${inlineToHtml(m[2], issues)}</li>`);
                i++;
            }
            if (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) issues.push(`text line directly after an ordered list: ${JSON.stringify(lines[i].slice(0, 60))}`);
            out.push(`<ol${first !== 1 ? ` start="${first}"` : ''}>\n${lis.join('\n')}\n</ol>`);
            continue;
        }
        // Paragraph: consecutive non-blank lines that do not start another block.
        if (/^[ \t]/.test(l)) issues.push(`indented text line outside a list: ${JSON.stringify(l.slice(0, 60))}`);
        const para = [];
        while (i < lines.length && lines[i].trim() && (para.length === 0 || !isBlockStart(lines[i]))) {
            para.push(lines[i].trim());
            i++;
        }
        out.push(`<p>${inlineToHtml(para.join('\n'), issues)}</p>`);
    }
    return out.length ? out.join('\n\n') + '\n' : '';
}

/** The text of the first "# " heading of a page (plain text), or null. */
export function firstHeadingText(md) {
    const m = /^# (.*)$/m.exec(String(md));
    return m ? inlineToText(m[1]).trim() : null;
}

// ---------------------------------------------------------------------------
// Document and well-formedness check
// ---------------------------------------------------------------------------

export const GENERATOR_META = 'update/ai/generate_ai_pages.mjs';

const STYLE = 'body{font-family:system-ui,sans-serif;line-height:1.45;max-width:56rem;margin:1rem auto;padding:0 1rem}'
    + 'ul,ol{padding-left:1.4rem}pre{white-space:pre-wrap;background:#f3f3f3;padding:.5rem}';

/**
 * Full HTML document around converted Markdown. No scripts, no external resources.
 * @param {{title: string, canonical: string, bodyHtml: string}} p
 */
export function htmlDocument({ title, canonical, bodyHtml }) {
    return '<!doctype html>\n'
        + '<html lang="en">\n'
        + '<head>\n'
        + '<meta charset="utf-8">\n'
        + '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        + `<meta name="generator" content="${escapeAttr(GENERATOR_META)}">\n`
        + `<title>${escapeHtml(title)}</title>\n`
        + `<link rel="canonical" href="${escapeAttr(canonical)}">\n`
        + `<style>${STYLE}</style>\n`
        + '</head>\n'
        + '<body>\n'
        + '<main>\n'
        + bodyHtml
        + '</main>\n'
        + '</body>\n'
        + '</html>\n';
}

const ALLOWED_TAGS = new Set(['html', 'head', 'meta', 'title', 'link', 'style', 'body', 'main',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'li', 'a', 'code', 'pre', 'strong', 'em', 'hr']);
const VOID = new Set(['meta', 'link', 'hr']);
const TAG_RE = /<(\/?)([a-z][a-z0-9]*)((?:\s+[a-z-]+="[^"<>]*")*)\s*>/y;
const ENTITY_OK_RE = /&(?:amp|lt|gt|quot);/y;

/**
 * Cheap well-formedness check of a document written by htmlDocument(): only the tags this
 * module emits, every non-void tag closed in the right order, no "<" or ">" outside tags,
 * every "&" one of &amp; &lt; &gt; &quot; (in text and attribute values), "<!doctype html>"
 * first. Returns a list of problems ([] = fine).
 */
export function checkWellFormed(html) {
    const problems = [];
    const s = String(html);
    if (!s.startsWith('<!doctype html>\n')) problems.push('does not start with <!doctype html>');
    const stack = [];
    let i = s.startsWith('<!doctype html>') ? '<!doctype html>'.length : 0;
    const checkAmp = (from, to, where) => {
        for (let k = s.indexOf('&', from); k >= 0 && k < to; k = s.indexOf('&', k + 1)) {
            ENTITY_OK_RE.lastIndex = k;
            if (!ENTITY_OK_RE.test(s)) { problems.push(`bare or unknown "&" ${where} at ${k}: ${JSON.stringify(s.slice(k, k + 12))}`); break; }
        }
    };
    while (i < s.length && problems.length < 10) {
        const lt = s.indexOf('<', i);
        const textEnd = lt < 0 ? s.length : lt;
        const gt = s.indexOf('>', i);
        if (gt >= 0 && gt < textEnd) problems.push(`">" in text at ${gt}: ${JSON.stringify(s.slice(Math.max(0, gt - 30), gt + 5))}`);
        checkAmp(i, textEnd, 'in text');
        if (lt < 0) break;
        TAG_RE.lastIndex = lt;
        const m = TAG_RE.exec(s);
        if (!m) { problems.push(`"<" that is not a known tag at ${lt}: ${JSON.stringify(s.slice(lt, lt + 40))}`); i = lt + 1; continue; }
        const [, slash, name, attrs] = m;
        if (!ALLOWED_TAGS.has(name)) problems.push(`tag <${slash}${name}> not in the emitted set`);
        checkAmp(lt, TAG_RE.lastIndex, 'in an attribute');
        if (slash) {
            if (VOID.has(name)) problems.push(`closing tag for void element </${name}>`);
            const open = stack.pop();
            if (open !== name) problems.push(`</${name}> closes <${open || 'nothing'}>`);
        } else if (!VOID.has(name)) {
            if (attrs && name !== 'a' && name !== 'ol' && name !== 'html') problems.push(`unexpected attributes on <${name}>`);
            stack.push(name);
        }
        i = TAG_RE.lastIndex;
    }
    if (stack.length) problems.push(`unclosed tags: ${stack.join(' > ')}`);
    return problems;
}
