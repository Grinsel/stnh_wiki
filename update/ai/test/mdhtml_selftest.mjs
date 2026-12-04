#!/usr/bin/env node
// Self-test of the Markdown -> HTML converter (update/ai/lib/mdhtml.mjs). No dependencies.
// Run: node update/ai/test/mdhtml_selftest.mjs   (exit 0 = all passed)
import { markdownToHtml, inlineToHtml, inlineToText, firstHeadingText, htmlDocument, checkWellFormed, escapeHtml, escapeAttr } from '../lib/mdhtml.mjs';
import { objectFallback } from '../lib/objectfallback.mjs';
import { escapeMd, escapeLineStart, code, paragraphs } from '../lib/markdown.mjs';
import { htmlToMarkdown } from '../lib/html2md.mjs';

let failed = 0, passed = 0;
function eq(name, got, want) {
    if (got === want) { passed++; return; }
    failed++;
    console.log(`FAIL ${name}\n  got:  ${JSON.stringify(got)}\n  want: ${JSON.stringify(want)}`);
}
function ok(name, cond, detail = '') {
    if (cond) { passed++; return; }
    failed++;
    console.log(`FAIL ${name}${detail ? `\n  ${detail}` : ''}`);
}
/** Convert and assert that the converter reported no issue. */
function conv(md) {
    const issues = [];
    const html = markdownToHtml(md, issues);
    if (issues.length) { failed++; console.log(`FAIL unexpected issues for ${JSON.stringify(md)}: ${issues.join('; ')}`); }
    return html;
}
function issuesOf(md) {
    const issues = [];
    markdownToHtml(md, issues);
    return issues;
}
const strip = (html) => html.replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

// --- escaping helpers ------------------------------------------------------------------
eq('escapeHtml', escapeHtml('a & b < c > d "e"'), 'a &amp; b &lt; c &gt; d "e"');
eq('escapeAttr', escapeAttr('x"y&z<'), 'x&quot;y&amp;z&lt;');

// --- headings ---------------------------------------------------------------------------
eq('h1', conv('# Borg Cube'), '<h1>Borg Cube</h1>\n');
eq('h2..h6', conv('## A\n\n### B\n\n#### C\n\n##### D\n\n###### E'), '<h2>A</h2>\n\n<h3>B</h3>\n\n<h4>C</h4>\n\n<h5>D</h5>\n\n<h6>E</h6>\n');
eq('heading with inline', conv('# Ships > Borg *(part 2 of 3)*'), '<h1>Ships &gt; Borg <em>(part 2 of 3)</em></h1>\n');
eq('heading with escaped markup', conv('# Item \\#2 \\[test\\]'), '<h1>Item #2 [test]</h1>\n');
eq('####### is text', conv('####### x'), '<p>####### x</p>\n');
eq('#word is text', conv('#hashtag'), '<p>#hashtag</p>\n');
eq('firstHeadingText', firstHeadingText('# A \\*star\\* and **bold** & `code`\n\nx'), 'A *star* and bold & code');

// --- paragraphs -------------------------------------------------------------------------
eq('paragraph', conv('Hello world.'), '<p>Hello world.</p>\n');
eq('two paragraphs', conv('One.\n\nTwo.'), '<p>One.</p>\n\n<p>Two.</p>\n');
eq('multi-line paragraph keeps the line break', conv('Line one\nline two'), '<p>Line one\nline two</p>\n');
eq('escaped line start "- " is a paragraph', conv(escapeLineStart('- not a list')), '<p>- not a list</p>\n');
eq('escaped line start "#"', conv(escapeLineStart('# not a heading')), '<p># not a heading</p>\n');
eq('escaped line start "1. "', conv(escapeLineStart('1. not a list')), '<p>1. not a list</p>\n');
eq('escaped "---" line', conv('\\------------------------'), '<p>------------------------</p>\n');
eq('"-- " (em dash at line start) is text', conv('-- quoted'), '<p>-- quoted</p>\n');
eq('paragraphs() helper', conv(paragraphs('First line\nSecond <b> & line')), '<p>First line</p>\n\n<p>Second &lt;b&gt; &amp; line</p>\n');
eq('blank lines with spaces', conv('A\n   \nB'), '<p>A</p>\n\n<p>B</p>\n');

// --- bullet lists ------------------------------------------------------------------------
eq('flat list', conv('- **Type:** Anomaly\n- **ID:** `x_1`'),
    '<ul>\n<li><strong>Type:</strong> Anomaly</li>\n<li><strong>ID:</strong> <code>x_1</code></li>\n</ul>\n');
const nested = conv('- A\n- B\n  - C\n  - D\n    - E\n- F');
eq('nested list', nested,
    '<ul>\n<li>A</li>\n<li>B<ul>\n  <li>C</li>\n  <li>D<ul>\n    <li>E</li></ul></li></ul></li>\n<li>F</li>\n</ul>\n');
eq('nested list survives tag stripping (one entry per line, indentation kept)', strip(nested), '\nA\nB\n  C\n  D\n    E\nF\n\n');
eq('list ending deep', conv('- A\n  - B\n    - C'), '<ul>\n<li>A<ul>\n  <li>B<ul>\n    <li>C</li></ul></li></ul></li>\n</ul>\n');
eq('empty bullet', conv('- A\n-\n- B'), '<ul>\n<li>A</li>\n<li></li>\n<li>B</li>\n</ul>\n');
eq('list then paragraph', conv('- A\n\nText'), '<ul>\n<li>A</li>\n</ul>\n\n<p>Text</p>\n');
eq('html2md output', conv(htmlToMarkdown('<div class="h-line">Has trait <strong>Machine</strong><div class="condition"><div class="h-line">The owner exists</div></div></div>')),
    '<ul>\n<li>Has trait <strong>Machine</strong><ul>\n  <li>The owner exists</li></ul></li>\n</ul>\n');
eq('label: value line survives stripping', strip(conv('- **Cost:** 8,400\n- **Tier:** 5')), '\nCost: 8,400\nTier: 5\n\n');

// --- ordered lists -----------------------------------------------------------------------
eq('ordered', conv('1. First\n2. [Second](https://x.org/ai/a.html) (`b`)'),
    '<ol>\n<li>First</li>\n<li><a href="https://x.org/ai/a.html">Second</a> (<code>b</code>)</li>\n</ol>\n');
eq('ordered start', conv('3. Third\n4. Fourth'), '<ol start="3">\n<li>Third</li>\n<li>Fourth</li>\n</ol>\n');
eq('ordered item with escaped quotes', conv('1. Inform target: \\\\"You will be assimilated.\\\\"'),
    '<ol>\n<li>Inform target: \\"You will be assimilated.\\"</li>\n</ol>\n');

// --- horizontal rule / footer -------------------------------------------------------------
eq('hr + footer', conv('---\n\n[Ships index](https://w.org/ai/ships/index.html) | [All areas](https://w.org/ai/index.html)'),
    '<hr>\n\n<p><a href="https://w.org/ai/ships/index.html">Ships index</a> | <a href="https://w.org/ai/index.html">All areas</a></p>\n');

// --- code fences (raw-data blocks of objectfallback.mjs) -----------------------------------
const fakeHumanize = { humanizeBlock: (b) => (JSON.stringify(b).includes('value') ? '[object Object]' : 'ok') };
const raw = objectFallback(fakeHumanize, [{ set_variable: { which: 'x<y', value: { a: '1 & 2' } } }, { ok: 1 }], null, '[object Object]');
const rawHtml = conv(raw);
ok('objectfallback block -> <pre><code>', rawHtml.includes('<pre><code>set_variable = {\n    which = x&lt;y\n    value = {\n        a = "1 &amp; 2"\n    }\n}</code></pre>'), rawHtml);
ok('objectfallback label paragraph', rawHtml.startsWith('<p>Raw data (game script form) of the entry shown above as "[object Object]"'), rawHtml);
eq('fence keeps markup characters verbatim', conv('```text\n**not bold** [x](y) `z` \\[ <a> &amp;\n  indented\n```'),
    '<pre><code>**not bold** [x](y) `z` \\[ &lt;a&gt; &amp;amp;\n  indented</code></pre>\n');
eq('empty fence', conv('```text\n```'), '<pre><code></code></pre>\n');

// --- inline: escapes ------------------------------------------------------------------------
eq('backslash escapes', inlineToHtml('\\[a\\] \\* \\_ \\` \\\\ \\< \\> \\& \\# \\- \\! \\|'), '[a] * _ ` \\ &lt; &gt; &amp; # - ! |');
eq('backslash before non-punctuation stays', inlineToHtml('C:\\path a\\b'), 'C:\\path a\\b');
eq('trailing backslash', inlineToHtml('end\\'), 'end\\');
eq('escapeMd round trip', inlineToText(escapeMd('[x] *y* _z_ <b> &amp; \\ `q` a_b')), '[x] *y* _z_ <b> &amp; \\ `q` a_b');
eq('escapeMd round trip HTML', inlineToHtml(escapeMd('Tom & Jerry <3 "quoted" \'s')), 'Tom &amp; Jerry &lt;3 "quoted" \'s');
eq('intra-word underscore literal', inlineToHtml('tech_lasers_1 and _x'), 'tech_lasers_1 and _x');

// --- inline: code -----------------------------------------------------------------------------
eq('code span', inlineToHtml('id `tech_a<b>&c`'), 'id <code>tech_a&lt;b&gt;&amp;c</code>');
eq('code span keeps backslashes and stars', inlineToHtml('`a\\*b**c`'), '<code>a\\*b**c</code>');
eq('code() with backtick', inlineToHtml(code('a`b')), '<code>a`b</code>');
eq('code() with leading backtick', inlineToHtml(code('`ab')), '<code>`ab</code>');
eq('escaped backtick is no code span', inlineToHtml('planet\\`s crust'), 'planet`s crust');

// --- inline: emphasis -------------------------------------------------------------------------
eq('bold', inlineToHtml('**Type:** Ship'), '<strong>Type:</strong> Ship');
eq('bold glued to text', inlineToHtml('**Label:**text'), '<strong>Label:</strong>text');
eq('italic', inlineToHtml('Star flag *"com_sol"* is set'), 'Star flag <em>"com_sol"</em> is set');
eq('bold+italic ***x***', inlineToHtml('***Behind the scenes:*** hidden'), '<em><strong>Behind the scenes:</strong></em> hidden');
eq('italic inside bold', inlineToHtml('**a *b* c**'), '<strong>a <em>b</em> c</strong>');
eq('bold inside italic', inlineToHtml('*a **b** c*'), '<em>a <strong>b</strong> c</em>');
eq('bold then italic glued ***', inlineToHtml('**bold***it*'), '<strong>bold</strong><em>it</em>');
eq('close both ***', inlineToHtml('*a **b***'), '<em>a <strong>b</strong></em>');
eq('emphasis around link', inlineToHtml('**[X](https://a.org/b.html)**'), '<strong><a href="https://a.org/b.html">X</a></strong>');
eq('continued marker', inlineToHtml('- x *(continued)*'), '- x <em>(continued)</em>');

// --- inline: links ------------------------------------------------------------------------------
eq('link', inlineToHtml('[Borg Cube](https://www.stnewhorizons.org/ai/ships/borg_cube.html) (`borg_cube`)'),
    '<a href="https://www.stnewhorizons.org/ai/ships/borg_cube.html">Borg Cube</a> (<code>borg_cube</code>)');
eq('link with code text', inlineToHtml('[`x_1`](https://a.org/ai/x_1.html)'), '<a href="https://a.org/ai/x_1.html"><code>x_1</code></a>');
eq('link with & in URL', inlineToHtml('[https://w.org/e.html?tab=a&select=b](https://w.org/e.html?tab=a&select=b)'),
    '<a href="https://w.org/e.html?tab=a&amp;select=b">https://w.org/e.html?tab=a&amp;select=b</a>');
eq('link text with escaped brackets', inlineToHtml('[Incident on \\[x.GetName\\[](https://a.org/ai/e.html)'), '<a href="https://a.org/ai/e.html">Incident on [x.GetName[</a>');
eq('link with encoded chars', inlineToHtml('[a](https://a.org/ai/x%7Ey.html)'), '<a href="https://a.org/ai/x%7Ey.html">a</a>');
eq('link with quote in URL is attribute-escaped', inlineToHtml('[a](https://a.org/x"y)'), '<a href="https://a.org/x&quot;y">a</a>');
eq('two links', inlineToHtml('Up: [A](https://a.org/1.html) | [B](https://a.org/2.html)'), 'Up: <a href="https://a.org/1.html">A</a> | <a href="https://a.org/2.html">B</a>');
eq('link text to plain', inlineToText('[**Bold** link](https://a.org/x.html)'), 'Bold link');

// --- issues (constructs outside the dialect) -------------------------------------------------------
ok('unclosed * reported', issuesOf('a *b').length === 1);
eq('unclosed * kept literal', markdownToHtml('a *b', []), '<p>a *b</p>\n');
ok('unclosed ** reported', issuesOf('**a').length === 1);
ok('unmatched backtick reported', issuesOf('a ` b').length === 1);
eq('unmatched backtick literal', markdownToHtml('a ` b', []), '<p>a ` b</p>\n');
eq('balanced [..] without link is literal (CommonMark), no issue', conv('a [object Object] *c*'), '<p>a [object Object] <em>c</em></p>\n');
ok('"[" without "]" reported', issuesOf('a [b c').length === 1);
eq('"[" without "]" literal', markdownToHtml('a [b c', []), '<p>a [b c</p>\n');
ok('malformed link target reported', issuesOf('[a]( b)').length >= 1);
ok('"]" alone reported', issuesOf('a ] b').length === 1);
ok('link with space in URL reported', issuesOf('[a](b c)').length >= 1);
ok('indent jump reported', issuesOf('- a\n      - b').length === 1);
ok('list starting indented reported', issuesOf('  - a').length === 1);
ok('odd indent reported', issuesOf('- a\n - b').length >= 1);
ok('lazy continuation reported', issuesOf('- a\ntext').length === 1);
ok('unclosed fence reported', issuesOf('```text\nabc').length === 1);
ok('indented text reported', issuesOf('    code?').length === 1);
ok('ordered numbering gap reported', issuesOf('1. a\n3. b').length === 1);
ok('**** reported', issuesOf('a **** b').length === 1);
ok('clean input has no issues', issuesOf('# T\n\n- **a:** `b`\n  - *c*\n\n1. d\n\n---\n\n[e](https://f.org/g.html)').length === 0);

// --- document + well-formedness -------------------------------------------------------------
const doc = htmlDocument({ title: 'A & B <x> - STNH Wiki (text mirror)', canonical: 'https://w.org/ai/a&b.html', bodyHtml: conv('# A\n\n- **x:** [y](https://w.org/ai/y.html)\n  - z\n\n```text\n<&>\n```\n\n1. o\n\n---\n\nEnd *e* `c`') });
ok('document starts with doctype', doc.startsWith('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'));
ok('document has viewport, title, canonical', doc.includes('<meta name="viewport" content="width=device-width, initial-scale=1">')
    && doc.includes('<title>A &amp; B &lt;x&gt; - STNH Wiki (text mirror)</title>')
    && doc.includes('<link rel="canonical" href="https://w.org/ai/a&amp;b.html">'));
ok('document has <main> and no script', doc.includes('<main>\n<h1>A</h1>') && doc.endsWith('</main>\n</body>\n</html>\n') && !/<script/i.test(doc));
eq('well-formed document', checkWellFormed(doc).join('; '), '');
ok('detects unclosed tag', checkWellFormed(doc.replace('</strong>', '')).length > 0);
ok('detects bad nesting', checkWellFormed(doc.replace('<em>e</em>', '<em>e<strong></em></strong>')).length > 0);
ok('detects bare <', checkWellFormed(doc.replace('End ', 'End < ')).length > 0);
ok('detects bare >', checkWellFormed(doc.replace('End ', 'End > ')).length > 0);
ok('detects bare &', checkWellFormed(doc.replace('End ', 'End & ')).length > 0);
ok('detects unknown entity', checkWellFormed(doc.replace('End ', 'End &nbsp; ')).length > 0);
ok('detects foreign tag', checkWellFormed(doc.replace('End ', 'End <div></div> ')).length > 0);
ok('detects script', checkWellFormed(doc.replace('</main>', '<script></script></main>')).length > 0);
ok('detects bare & in attribute', checkWellFormed(doc.replace('a&amp;b.html', 'a&b.html')).length > 0);

console.log(`mdhtml self-test: ${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
