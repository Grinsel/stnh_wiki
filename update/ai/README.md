# `/ai/` plain-text mirror generator

Builds `ai/` (minimal static HTML pages with real `<a href>` links, no JavaScript, English only)
from the same data and the same humanize logic as the interactive wiki, for chatbots and AI
agents, plus the site-root files `llms.txt`, `robots.txt` and `sitemap.xml`. Plan:
`PLAN_AI_ACCESS_2026-12.md`. The pages are built as Markdown (area modules, `lib/site.mjs`) and
converted to HTML only when written (`lib/mdhtml.mjs`, see "Markdown -> HTML" below); why HTML:
see "Links between pages".
`ai/` and the three root files are committed (always LF, `.gitattributes`). Every update batch file
regenerates them and commits them in the same commit as the data (`UPDATE(_QUICK).bat`: last
phase `ai` of `UPDATE_WIKI.py`; `UPDATE_EVENTS*.bat`, `UPDATE_TECHTREE.bat`:
`python UPDATE_WIKI.py --only ai` after their own pipeline). The deploy does not build them. If
the generator fails there, the site update is still committed with a warning and `phase_ai`
resets `ai/` and the root files to the last commit (`restore_ai_output`).

## Run

```
node update/ai/generate_ai_pages.mjs                 # all implemented areas, wipes and rebuilds ai/
node update/ai/generate_ai_pages.mjs --only tech     # only ai/tech/ (+ ai/index.html); comma list allowed
node update/ai/generate_ai_pages.mjs --strict        # additionally fail on search_index types without an area module
node update/ai/generate_ai_pages.mjs --areas tech,ships   # load ONLY these area modules
node update/ai/generate_ai_pages.mjs --out <dir>     # write to <dir> (absolute or repo-relative) instead of <repo>/ai/
node update/ai/generate_ai_pages.mjs --base-url http://127.0.0.1:8765/ --out <dir>   # local test build (see below)
```

Parallel development: `node update/ai/generate_ai_pages.mjs --areas tech,<yours> --out <your scratch dir>`

- `--areas a,b`: only these files under `areas/` are imported and loaded; every other area counts
  as not implemented (its pairs are *pending*, `page.ref` to it gives name + id). So another
  agent's half-written module cannot break your run. Unknown area name = exit 2. (`--only` is
  different: it still loads all modules and only limits rendering/wiping.)
- `--out <dir>`: everything (wipe, write, checks) happens in `<dir>`; the root files go to
  `<dir>/_root/` instead of the repo root, so dev and parallel runs never touch the repo root.
  Accepted only if it is not the repo root or a parent of it, and is missing, empty, or a
  previous output of this generator (its `index.html` carries
  `<meta name="generator" content="update/ai/generate_ai_pages.mjs">`, or an older `index.md`
  starts with the root title); otherwise exit 2. Combinable with all other flags.
- `--base-url <url>`: base of every absolute URL in the output (links between mirror pages,
  interactive wiki and picture links, `llms.txt`, `robots.txt`, `sitemap.xml`); `http://` or
  `https://`, a missing trailing `/` is added. Default: `DEFAULT_SITE_URL` in `lib/config.mjs`
  (`https://www.stnewhorizons.org/`). The default output is what is committed; a run with another
  base prints a "do not commit" note. For a locally navigable copy:
  `--base-url http://127.0.0.1:8765/ --out <scratch dir>` and serve that dir, or build into `ai/`
  without `--out` and use `serve_local.py` (then regenerate without `--base-url` before committing).

Node 24, no npm packages. Exit code: 0 = all checks passed, 1 = a check failed (pages are still
written so they can be inspected), 2 = crash / invalid area module / a root file of the same
name exists in the repo root that this tool did not write (checked before anything is written).
`--only` is for iteration; the full run is authoritative (it wipes the whole output dir, so it
also removes stale areas and any `.md` page of the format before 04.12.). A full run takes
about 20-30 s; peak memory about 750 MB (the full English localisation is 27 MB of JSON).

Converter self-test (no dependencies): `node update/ai/test/mdhtml_selftest.mjs` (exit 0 = pass).

## Layout

```
update/ai/
  generate_ai_pages.mjs   entry point: discover areas, load, plan, render, check, write
  lib/config.mjs          paths, SITE_URL (+ setSiteUrl for --base-url, mirrorUrl), size limits
  lib/runtime.mjs         runs js/ui-strings.js, js/data.js, js/i18n.js, js/humanize.js unmodified in node:vm
  lib/html2md.mjs         humanize HTML -> Markdown (nested bullet lists)
  lib/mdhtml.mjs          generator Markdown -> HTML (own converter for exactly the emitted dialect),
                          HTML document frame, well-formedness check
  lib/htmlpage.mjs        finalPage(): ASCII typography + Markdown -> HTML document; the one function
                          used both for size decisions (lib/site.mjs) and for writing
  lib/objectfallback.mjs  raw script view for blocks humanize shows as "[object Object]" (used by page.humanize)
  lib/rootfiles.mjs       llms.txt, robots.txt, sitemap.xml
  lib/markdown.mjs        escapeMd, paragraphs, code, link, bullets, formatInt, compareKeys
  lib/naming.mjs          id -> file name rules
  lib/site.mjs            registry of planned pages, index layout/splitting, page helper, item page assembly
  lib/fallback.mjs        generic output of unrendered JSON fields via Humanize.humanizeBlock
  lib/typography.mjs      asciiTypography(): final pass mapping typographic punctuation to ASCII
  lib/checks.mjs          completeness, size, links, markup, ASCII-typography checks
  areas/<area>.mjs        one module per area (auto-discovered)
  test/mdhtml_selftest.mjs  self-test of the converter
  serve_local.py          local test server with UTF-8 charset headers (see "Serving" below)
```

Output: `ai/index.html` (root), `ai/<area>/index.html`, `ai/<area>/groups/*.html` (only when an
index is too big), `ai/<area>/<stem>.html` (one page per item, plus `<stem>.part-N.html` if split),
and the root files (see below). Only `.html` files; the generator never writes `.md` pages.

## Browser runtime (lib/runtime.mjs)

The classic scripts run in one `vm` context whose global is also `window`, with two shims:
`document.createElement('div')` (textContent -> innerHTML escaping like a browser, used by `esc()`)
and `fetch(path)` (reads repo-relative files from disk). `ctx.runtime` is this runtime:
`{ Humanize, I18n, DataManager, UI_STRINGS, window, setLocModules, importBrowserModule, locText,
locTextMultiline }`.

**Localisation = the browser's end state.** Every page first loads its module files
(`I18n.setLanguageForModule('english', modules[0])` + `mergeModule` for the rest; `common.json`
always included) and then calls `I18n.loadFullLocalisation()`, which merges the full
`assets/localisation/english.json` (27 MB, 252k keys) over them; for a key in both, the full file
wins. Before an area's `load()` and `render()` the generator calls `setLocModules(locModules)`,
which runs exactly these three steps, so every area sees the full English localisation (tooltip
texts, event option texts and descriptions, tech category names, ...). `locModules` should name
what the area's human page loads; since the full file is a superset of the module files, the
list does not change any text. Only English is ever read: `assets/localisation/en/*.json` and
`assets/localisation/english.json`; any other language file is refused (error). Areas are loaded
and rendered grouped by `locModules`, so the 252k keys are merged once per distinct list.

Use `ctx.loc(key)` (text, or `null` when the key has no text) instead of comparing
`I18n.t(key) !== key`: a few keys have a text equal to the key (`OK`). `ctx.locMultiline(key)`
keeps line breaks (`I18n.tMultiline`). A fallback for a missing text is only for keys that
genuinely have no text in the game's localisation files; say so in those words.

`ctx.importBrowserModule('js/tech/data.js')` imports a browser ES module unmodified (with
`globalThis.window` = the vm global, so `window.I18n` works). Only for modules without DOM/D3 at
top level. Do not import D3 code (`js/tech/render.js` etc.).

## Area-module interface

One file `update/ai/areas/<area>.mjs` per area; file name must equal `area`. Files starting with
`_` are ignored. No central list to edit, so parallel work does not conflict. Every module is
loaded on every run (also with `--only`), so `load()` must be reasonably cheap; `render()` runs
only for rendered areas. `load()` always runs before `render()` in the same process, so module-level
caches filled in `load()` are fine.

```js
export default {
  area: 'tech',                      // /^[a-z][a-z0-9_]*$/, = output dir ai/<area>/
  title: 'Technologies',             // index heading, link text on ai/index.html
  typeLabel: 'Technology',           // default "Type:" on item pages (item.typeLabel overrides)
  description: '...',                // one sentence, shown on ai/index.html and the area index
  indexNote: '...',                  // optional: how the index is grouped/sorted, shown on index pages
  covers: [['tech', 'technology']],  // search_index (m, t) pairs; each pair belongs to exactly one area
  locModules: ['tech'],              // assets/localisation/en/<name>.json merged over common.json
  async load(ctx) { return items; }, // see ItemSpec
  render(item, page) { return md; }, // Markdown body (from "## ..." sections on), see below
};
```

**ItemSpec** (one per page, returned by `load`):

| field | required | meaning |
|---|---|---|
| `m`, `t`, `id` | yes | identity; must equal the `search_index` entry (`m`, `t`, `id`) |
| `name` | yes | display name, plain text (already localised) |
| `group` | no | index path, e.g. `['Physics', 'Particles']`; `[]` = ungrouped |
| `sortKey` | no | array compared element-wise within a group (numbers numerically, strings case-insensitive by code point); default `[name]`, ties by `id` |
| `summary` | no | short plain text after the link in index lines |
| `typeLabel` | no | overrides the module's `typeLabel` |
| `humanUrl` | no | site-root-relative URL of the interactive page, e.g. `tech.html?focus=<id>` (URL-encode the id) |
| `data` | no | anything; handed back to `render` as `item.data` |

**`ctx`** (in `load`, and as `page.ctx`): `runtime` (see above), `readJson(relPath)` (cached),
`searchIndex`, `Humanize`, `I18n`, `loc(key)`, `locMultiline(key)`, `importBrowserModule(relPath)`,
`registry`, `md` (markdown helpers), `siteUrl(rel)`.

**`page`** (in `render`, bound to the item's page path):

- `page.ref(m, t, id, text?)` — ``[Name](https://www.stnewhorizons.org/ai/<area>/<stem>.html) (`id`)`` if that item has a page (any implemented
  area), else ``Name (`id`)``. Use this for every cross reference; links appear automatically once
  the target area is implemented. `page.href(m, t, id)` gives the bare absolute URL or `null`;
  `page.nameOf(m, t, id)` the best name: the item's page name, else (area not loaded in this run)
  the text of its `search_index` name key, else the text of the id as a localisation key, else
  the id. It never returns a raw localisation key, so modules need no own name fallbacks.
- `page.humanize(block, label)` — `Humanize.humanizeBlock(block, label)` as Markdown (nested
  bullets). Pass the JSON key as `label` so weight blocks (`ai_weight`, `spawn_chance`, ...) get
  the summary form, as on the human pages. **"[object Object]":** `js/humanize.js` prints this
  for a few value shapes (`set_variable` / `check_variable` with a block value,
  `custom_tooltip_fail` with a block, some lists; the human page shows the same). Wherever the
  humanized HTML contains it, `page.humanize` appends the affected top-level entries as a fenced
  `text` code block in the game's script form (`key = { ... }`), labelled "Raw data (game script
  form) ..." (`lib/objectfallback.mjs`). Modules add no raw-JSON fallbacks of their own.
- `page.html(html)` — any HTML snippet from browser code as Markdown (event links resolved).
- `page.remainingFields(obj, handledKeys, {title, level, prefix})` — the generic fallback: every
  key of `obj` not in `handledKeys` is output (scalars as `- **Label:** value`, objects/arrays via
  `humanizeBlock`). **Every module must end `render` with this on the raw item object**, so new
  pipeline fields are never dropped. Put keys you deliberately skip into `handledKeys`.
- `page.siteUrl(rel)`, `page.path`.

`render` returns the body only. The framework adds the title (`# name`), the header list
(Type, ID, "Listed in" link to the index page that lists the item, interactive wiki URL) and the
footer (links to area index and root). Use `##` for sections and `###` below; an item page whose
written HTML is over 48 KB is split at `##` borders into `<stem>.part-N.html` automatically (the
split budget is lowered until every part, measured as the final HTML file, fits). A single `##` section that
is itself too large is cut before a top-level line (bullet, paragraph, `###`) where possible;
each continuation starts with the section heading plus "(continued)", the current `###` heading
(continued), and, if the cut had to fall inside a nested list, the parent bullets marked
*(continued)*, so no part starts in deep indentation. A cut inside a code fence closes and
reopens the fence.

### HTML -> Markdown (lib/html2md.mjs)

Every `div.h-line` (and other block tag) becomes a bullet, a `div.condition` nests one level
below the line it belongs to. Two humanize.js quirks are handled here, for every area:

- Entries that humanize.js joins without a separator are put on separate lines (wording
  unchanged): a modifier value span directly after another element ("+1000 Alloys+50
  Influence"), a block label directly after text ("The owner existsAny one of:"), a capitalised
  word directly after a closing element ("+10 Unity</span>Multiplier: ..."), and inside plain
  text only after "exists" / "is set" / a number before a condition sentence start
  ("at least 250Has Energy Credits"; deliberately narrow, event ids never match).
- A `div.condition` whose parent line has no text of its own (the "If the following is true:" /
  "Then do:" parts of `humanizeIf`) stays on the parent's level instead of hanging under the
  previous, unrelated bullet. An `h-line` directly inside an `h-line` with text (the conditions
  of "Blocked if" in weight summaries) is nested under it.

Modules do not pre-process humanize data or HTML for these cases.

Markdown rules for modules: escape every piece of data text with `escapeMd` (or `paragraphs` for
multi-line text); ids in `code()`; never emit HTML; stay inside the dialect of "Markdown -> HTML"
below (check (d) fails otherwise); stable order only (no `localeCompare`, no object-key order
from unordered sources, no dates/random).

### Markdown -> HTML (lib/mdhtml.mjs)

The last step before writing (`finalPage()` in `lib/htmlpage.mjs`: ASCII typography, then this
converter, then the document frame). Own code, no npm package: it supports exactly the dialect the
generator emits (inventory of the full output, 04.12.: every block separated by a blank line,
no tables, blockquotes, images or raw HTML), and nothing else:

| Markdown | HTML |
|---|---|
| `# ` .. `###### ` heading | `<h1>` .. `<h6>` |
| paragraph (one line; several lines kept with a line break) | `<p>` |
| `- ` bullets, nested by 2 spaces per level | `<ul><li>`, nested `<ul>` inside the parent `<li>` |
| `1. ` ordered items (top level only) | `<ol><li>` |
| `---` | `<hr>` |
| fence ```` ```text ```` ... ```` ``` ```` at column 0 (raw-data blocks of `objectfallback.mjs`) | `<pre><code>` |
| `\x` (ASCII punctuation), `\1. ` at a line start (`escapeLineStart`) | literal `x`, `1. ` |
| `` `code` ``, ``` ``a`b`` ``` | `<code>` |
| `**b**`, `*i*`, `***bi***` (every unescaped `*` is a marker) | `<strong>`, `<em>`, properly nested |
| `[text](absolute-url)` | `<a href="url">text</a>` |
| balanced `[...]` that is no link (e.g. "[object Object]") | literal text |

`&`, `<`, `>` are always escaped (`"` too in attributes). Constructs outside the dialect (an
unmatched `*` or backtick, `[` without `]`, a stray `]`, a malformed link target, a list that does
not start at the top level, an indentation jump, a lazy continuation line, an unclosed fence)
are converted as literal text and reported; check (d) fails on every report.

Page frame: `<!doctype html>`, `<html lang="en">`, `<meta charset="utf-8">`, viewport,
`<meta name="generator">`, `<title>` = first heading + " - STNH Wiki (text mirror)" (the root
index: its heading), `<link rel="canonical">` to the page's own absolute URL, a one-line inline
style, the content in `<main>`. No scripts, no external resources.

Layout for naive tag stripping (how many chat tools read a page): every block and every `<li>`
starts its own line, a nested `<ul>` starts on the line of its parent item, its items are
indented by two spaces per level, and its closing tags follow its last item on that line.
Stripping all tags leaves the lines and indentation of the Markdown without the `- ` markers.

**ASCII typography.** All output (pages and root files) is ASCII apart from real letters from
game text (é, ü, ...). Modules write their own structure in ASCII: ` - ` as separator (not an em
dash), ` > ` in breadcrumbs, ` | ` between footer links, `->` / `<-` for arrows, `x` for
multipliers, straight quotes, `...`. After rendering, `asciiTypography()` (`lib/typography.mjs`)
runs over every page and root file and maps what comes from game text, `js/humanize.js` and
`js/ui-strings.js` the same way (em dash -> ` - `, or `-- ` where a single dash would start a
Markdown list item; en dash/minus -> `-`; `‘’“”´«»` -> straight quotes; `…` -> `...`; `›` -> `>`;
`·` -> `|`; `→ ← ↔` -> `-> <- <->`; `× ≤ ≥ ±` -> `x <= >= +/-`; special spaces -> space;
zero-width and direction marks removed). Check (e) fails if any of these characters is left.
Reason: a client that gets a text file without `charset=utf-8` (e.g. `llms.txt` from another host) shows `â€”` for `—`.

### Worked example: `areas/tech.mjs`

- `covers: [['tech', 'technology']]`, `locModules: ['tech']` (same as `tech-list.html`).
- `load`: imports `js/tech/data.js` for `getTechName`, `getTechDescription`, `getCategoryLabel`,
  `getAreaLabel`, `formatEffectDisplay` (the browser's own text helpers), reads the three
  `assets/tech/technology_*.json`, builds reverse maps (leads-to from `prerequisites`, required-by
  from `search_index` `p` of non-tech entries), returns 1,998 items with
  `group: [areaLabel, categoryLabel]`, `sortKey: [tier, name, id]`,
  `summary: 'tier 5, cost 8,400, rare'`, `humanUrl: 'tech.html?focus=<id>'`.
- `render`: sections Properties, Description, Prerequisites, Leads to, Effects (grouped like the
  tooltip), Unlocks (by type; items found in `tech_item_map.json` become `page.ref` links),
  Required by other wiki entries, Faction availability, Alternate names, then
  `page.remainingFields(t, handled)`.
- Effects differ from the human page in presentation only (since 04.12.):
  - The data lists a component modifier once per component (`effects[].component`). Identical
    effects (same text, key, value, source, type) are ONE line that names all components as
    nested bullets and says the bonus belongs to each component separately and is not cumulative
    for the technology (the human page repeats the line, e.g. eight times "+15% Speed").
    A section note says that "via component" effects are modifiers of that component.
  - Keys `factor` and `add` are left out (`WEIGHT_BLOCK_KEYS`): the pipeline
    (`update/techtree/component_parser.py`) reads every `key = number` of the first
    `modifier = { }` block, which is often the component's `ai_weight` / the tech's weight
    modifier block (`modifier = { factor = 0 <condition> }`), not an effect. The human page still
    shows them ("+0.00 Factor"). A tech whose only effects were such keys shows "None listed."
- Unlocks of type "Other" named `custom`, `component`, `ship` or `diplo_action` are the block
  names of the game's `prereqfor_desc` (a hand-written unlock entry with title/desc localisation
  keys); the pipeline keeps only the block name. They are not listed as unlocks ("Custom"); a
  note says the in-game tooltip has such an entry whose text is not in the wiki data.

## Naming rules (lib/naming.mjs)

- Item page: `ai/<area>/<stem>.html`. `stem` = id with every character outside `A-Z a-z 0-9 . _ -`
  replaced by `_`; a leading/trailing `.` becomes `_`; `index`, `groups` and Windows device names
  (`CON`, `NUL`, `COM1`, ...) get a trailing `_`; max 150 characters.
- If two items of one area get stems that are equal ignoring case, ALL of them get
  `~<first 8 hex of sha1(m \0 t \0 id)>` appended (order-independent, deterministic).
- Group index pages: `ai/<area>/groups/<slug>.<slug>....html` (slug = lower-case `a-z 0-9 -` of the
  group label; sibling clashes get `-2`, `-3` in label order). Oversized leaf groups are split into
  `<...>.part-N.html`; ungrouped items that do not fit go to `groups/_all.part-N.html`.
- The run fails if two written paths differ only in case.

## Links between pages: absolute URLs as real HTML links

Every link from one mirror page to another (index items, group pages, "Up:", "Listed in", footer,
part navigation of split pages, cross references via `page.ref`/`page.href`, the root index) is the
full URL `<base>ai/<path>.html` (`mirrorUrl()` in `lib/config.mjs`, used by `pageHref()` in
`lib/site.mjs` and by `lib/rootfiles.mjs`), written as `<a href="...">`.

Why (tests 04.12.): ChatGPT's web tool fetched `/ai/index.md` but could open neither
`ships/index.md` (relative link) nor, after the switch to absolute URLs in the Markdown text,
`https://www.stnewhorizons.org/ai/ships/index.md`, although both answer 200. Working hypothesis:
it opens only URLs the user gave and real hyperlinks (HTML `<a href>`) of pages it has opened;
URLs inside a `text/markdown` body are not links for it. Google Gemini could not read the mirror at
all; it relies mostly on Google's index, which handles HTML far better than `.md`. Hence the pages
are HTML since 04.12. (same content and structure as the Markdown before). Whether this fixes
ChatGPT and Gemini is not tested yet.

## Index layout (lib/site.mjs `buildAreaIndex`)

The whole area is listed on `ai/<area>/index.html` if its written HTML fits in 45 KB (with
`##`/`###` headings per group level). Otherwise the index lists its direct items (if they fit) and
links one page per child group, recursively; a leaf group that is still too big is split into
parts of about 45 KB (item lines measured as `<li>` HTML, page frame measured on an empty part).
Every item line: ``- [Name](https://www.stnewhorizons.org/ai/<area>/<stem>.html) - `id` - summary``.
Group headings and "Listed in" use the breadcrumb ``Area > Group > Subgroup``.

## Checks (lib/checks.mjs) — any error gives exit code 1

- **(a) completeness:** every `search_index.json` entry whose (m, t) is covered by an area module
  has exactly one planned page; for areas rendered in this run the page is written and linked from
  an index page of its area. Uncovered (m, t) pairs are printed as *pending* (error only with
  `--strict`). Items not in `search_index` are allowed (warning).
- **(b) size:** every page ≤ 50 KiB (51,200 bytes, UTF-8), measured on the written HTML file.
- **(c) links:** every `href` of the written HTML that points below `<base>ai/` is mapped back to
  its file and must hit a written page (exact case) or (with `--only`) a planned page of an
  implemented area; nothing may leave `ai/`. A relative href is an error. Every page has exactly
  one `<link rel="canonical">`, equal to its own URL. Links to the interactive wiki
  (`tech.html?...`) and to pictures are not mirror links and are not checked. (a) uses the same
  `<a href>` list for "linked from an index page".
- **(d) markup:** (1) the intermediate Markdown has no raw tag (`<div>`, `</span>`, ...) or entity
  (`&amp;`, `&#215;`) outside code spans (game data / humanize HTML must have become text);
  (2) the converter reported no construct outside its dialect; (3) the HTML is well-formed in the
  simple sense of `checkWellFormed()`: only the emitted tags, balanced and properly nested, no bare
  `<`, `>` or `&` (only `&amp; &lt; &gt; &quot;`), `<!doctype html>` first.
- **(e) ASCII typography:** no em/en dash, curly quote, `´`, guillemet, `…`, `›`/`‹`, `·`, `•`,
  arrow, `×`, `≤`/`≥`/`±`, special space or zero-width/direction mark anywhere in a written page
  (code included) or root file (`BANNED_RE` in `lib/typography.mjs`). Real letters are allowed.
- Also enforced while building: unique area names and (m, t) ownership, unique item identities,
  no path collisions.

## Determinism

Two runs on the same data give byte-identical output (pages and root files): all sorting uses
`compareKeys` (code-point order), no timestamps except the data version from
`assets/last_update.json` / `js/build-version.js`; the sitemap has no `lastmod`.
Check: hash the tree after two runs (e.g. `find ai -type f | sort | xargs sha1sum | sha1sum`).

## Root files (lib/rootfiles.mjs)

Written on every run, after the pages: into the repo root, or into `<out>/_root/` with `--out`.

- `llms.txt` (llmstxt.org format, itself plain text/Markdown): H1 title, blockquote summary,
  short navigation notes, links to `https://www.stnewhorizons.org/ai/index.html` and to every area
  index (with entry counts and the area description), the interactive wiki under `## Optional`.
- `robots.txt`: allows everything, `Sitemap:` line.
- `sitemap.xml`: the HTML pages of the repo root (`*.html`) and every `.html` page under the output
  directory as it is on disk after writing (so an `--only` run still lists the other areas),
  absolute URLs from `SITE_URL` (`lib/config.mjs`), sorted, no `lastmod`.

Each file contains the line mark "generated by update/ai/generate_ai_pages.mjs". Before writing
anything, a run without `--out` checks the repo root: a file of one of these names without that
mark (hand-written, from another tool) is never overwritten; the run stops with exit code 2.

## Serving (charset, caching)

The pages are UTF-8 and ASCII apart from letters in game text, and declare `<meta charset="utf-8">`.

- Production (Railway, Caddy): `file_server` sends `*.html` as `text/html; charset=utf-8`;
  `/Caddyfile` sets `text/plain; charset=utf-8` for `/llms.txt` and `/robots.txt`, and
  `Cache-Control: public, max-age=3600, must-revalidate` for `/ai/*` and the three root files
  (they are regenerated under the same names on every update). The `no-cache` rule for the wiki's
  own `*.html` pages excludes `/ai/*`, so every mirror page gets exactly one `Cache-Control`.
  `/ai/` (directory) serves `ai/index.html`. Old `.md` URLs of the mirror (format before 04.12.)
  answer `301` to the same path with `.html`. A missing path still falls back to the wiki's
  `index.html` with 200, as before.
- Local test: `python update/ai/serve_local.py [port]` (default 8765, binds 127.0.0.1, serves
  the repo root; `.html` as `text/html; charset=utf-8`, `.txt` as `text/plain; charset=utf-8`).
