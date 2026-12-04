// Area module: events (search_index m="events", t="event").
//
// Mirrors what a human sees on events.html:
//   - the event list card (js/render.js eventCard): name, type badge, id, snippet,
//     named like js/pages/events.js (index name, else "<id>.name" / "<ns>.name" loc, else id);
//   - the event detail panel (js/render.js eventDetail + renderOption): picture, meta badges
//     (type, id, namespace, triggered only, hidden, fire once, diplomatic, source file),
//     descriptions with their conditions, trigger conditions, immediate effects, every option
//     (name, custom tooltip, "Requires", "Shows if", effects, triggered events), after effects,
//     mean time to happen, on_action hooks, "Triggered By", "Triggers";
//   - the chain navigation in the sidebar (js/ui/namespace-nav.js showChainNav), built from
//     relationships.json with the browser's own js/chain-index.js (run unmodified in node:vm).
// Additionally (data the human page does not show, but which is in the JSON): option AI
// weights (ai_chance), flags set, event location scope, base event, situation-log event
// chains (assets/event_chains.json) the event refers to.
// All PDX blocks go through page.humanize (= Humanize.humanizeBlock, same as dualView()).
// Section titles are the page's own UI strings (I18n.ui('ui.event.*')).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { escapeMd, paragraphs, code, bullets, formatInt, compareKeys } from '../lib/markdown.mjs';
import { REPO_ROOT } from '../lib/config.mjs';

/** Sidebar chain lists longer than this are shown in full only on the chain root's page. */
const CHAIN_FULL_LIST_MAX = 12;
const NO_NAMESPACE = '(no namespace)';

let I18n = null;             // live I18n of the browser runtime
let LOC = null;              // { loc, multi }: ctx.loc / ctx.locMultiline (text of a key, or null)
let detailById = null;       // id -> raw event from assets/events_detail/<ns>.json
let indexById = null;        // id -> assets/events_index.json entry
let namespaces = null;       // assets/namespaces.json
let chainIndex = null;       // ChainIndex from js/chain-index.js (browser code)
let relationships = null;    // assets/relationships.json
let onActionsByEvent = null; // event id -> Set(on_action) from assets/on_actions.json
let eventChains = null;      // assets/event_chains.json
let chainRefs = null;        // situation-log chain id -> sorted event ids referencing it
let chainDepths = null;      // chain id -> { depth: Map, parent: Map } (lazy)
let getPictureUrl = null;    // DataManager.getPictureUrl (browser) or a copy

/** Text of a localisation key, or null when the key has no text (ctx.loc). */
function locText(key) {
    return LOC.loc(key);
}

/** Display name exactly like js/pages/events.js: index name, "<id>.name", "<id minus .N>.name", else the id. */
function eventName(entry) {
    return eventNameInfo(entry).name;
}

/** { name, key }: key = localisation key the name came from (null for index name or id). */
function eventNameInfo(entry) {
    const n = (entry.name || '').trim();
    if (n) return { name: n, key: null };
    for (const key of [entry.id + '.name', entry.id.replace(/\.\d+$/, '') + '.name']) {
        const r = locText(key);
        if (r && r.trim()) return { name: r.trim(), key };
    }
    return { name: entry.id, key: null };
}

function typeLabel(type) {
    const l = I18n.ui('ui.event_type.' + type);
    return l && l !== 'ui.event_type.' + type ? l : String(type || '').replace('_event', '');
}

/** Sort key for ids like "STH_foo.12": [prefix, number, id] so .2 comes before .10. */
function idSortKey(id) {
    const m = /^(.*)\.(\d+)$/.exec(id);
    return m ? [m[1], Number(m[2]), id] : [id, -1, id];
}

function sortIds(ids) {
    return [...new Set(ids)].sort((a, b) => compareKeys(idSortKey(a), idSortKey(b)));
}

/** Run the unmodified browser ChainIndex (classic script) in its own vm context. */
function loadChainIndex() {
    const src = fs.readFileSync(path.join(REPO_ROOT, 'js', 'chain-index.js'), 'utf8');
    const context = vm.createContext({});
    return vm.runInContext(`${src}\n;ChainIndex`, context, { filename: 'js/chain-index.js' });
}

/** Undirected BFS depths from the chain root, copy of buildDepthMap() in js/ui/namespace-nav.js (+ parent for the path). */
function chainDepthInfo(chain) {
    if (chainDepths.has(chain.id)) return chainDepths.get(chain.id);
    const memberSet = new Set(chain.members);
    const depth = new Map([[chain.root, 0]]);
    const parent = new Map();
    const queue = [chain.root];
    while (queue.length) {
        const cur = queue.shift();
        const rel = relationships[cur];
        if (!rel) continue;
        const neighbours = [...(rel.triggers || []), ...(rel.triggered_by || [])];
        for (const n of neighbours) {
            if (memberSet.has(n) && !depth.has(n)) {
                depth.set(n, depth.get(cur) + 1);
                parent.set(n, cur);
                queue.push(n);
            }
        }
    }
    const info = { depth, parent };
    chainDepths.set(chain.id, info);
    return info;
}

/** Collect situation-log event chain ids (event_chains.json keys) mentioned anywhere in a block. */
function collectChainIds(v, out) {
    if (Array.isArray(v)) { for (const x of v) collectChainIds(x, out); return; }
    if (v && typeof v === 'object') {
        for (const k of Object.keys(v)) {
            const x = v[k];
            if (typeof x === 'string' && Object.prototype.hasOwnProperty.call(eventChains, x)
                && /event_chain/.test(k)) out.add(x);
            else collectChainIds(x, out);
        }
    }
}

/** Option display name like renderOption() in js/render.js (but without its "[object Object]" for conditional names). */
function optionName(opt) {
    if (Array.isArray(opt.name_key)) {
        const texts = [];
        for (const n of opt.name_key) {
            if (typeof n === 'string') texts.push({ key: n, text: locText(n) });
            else if (n && typeof n.text === 'string') texts.push({ key: n.text, text: locText(n.text) });
        }
        return texts;
    }
    if (!opt.name_key) return [{ key: null, text: I18n.ui('ui.misc.unnamed') }];
    return [{ key: opt.name_key, text: locText(opt.name_key) }];
}

function optionNamePlain(opt) {
    return optionName(opt).map(n => n.text || n.key || '').filter(Boolean).join(' / ');
}

function optionNameMd(opt) {
    return optionName(opt).map(n => (n.text ? escapeMd(n.text) : n.key ? code(n.key) : '')).filter(Boolean).join(' / ');
}

/** Wrap humanize output so it is always a bullet list (a plain one-liner becomes one bullet). */
function asBullets(md) {
    if (!md) return '';
    return /^\s*- /.test(md) ? md : `- ${md}`;
}

/**
 * Humanize.humanizeBlock(block, label) as a Markdown bullet list (page.humanize, including
 * its raw-data fallback for "[object Object]"); a plain one-liner becomes one bullet.
 */
function humanizeMd(page, block, label) {
    return asBullets(page.humanize(block, label));
}

export default {
    area: 'events',
    title: 'Events',
    typeLabel: 'Event',
    description: 'All in-game events (story, anomaly, crisis, on_action and hidden helper events): texts, trigger conditions, immediate effects, every option with its conditions and effects, AI weights, and the chains of events they trigger.',
    indexNote: 'Grouped by event namespace (the part of the event ID before the dot); within a namespace sorted by ID number. Each line: name, ID, event type, number of options, flags. Events without a localised title are named by their ID.',
    covers: [['events', 'event']],
    // As events.html: the 'events' module, then the full English localisation (the runtime
    // always adds it, like I18n.loadFullLocalisation()).
    locModules: ['events'],

    async load(ctx) {
        I18n = ctx.I18n;
        LOC = { loc: ctx.loc, multi: ctx.locMultiline };
        const index = ctx.readJson('assets/events_index.json');
        namespaces = ctx.readJson('assets/namespaces.json');
        relationships = ctx.readJson('assets/relationships.json');
        eventChains = ctx.readJson('assets/event_chains.json');
        const onActions = ctx.readJson('assets/on_actions.json');

        indexById = new Map(index.map(e => [e.id, e]));
        detailById = new Map();
        const files = fs.readdirSync(path.join(REPO_ROOT, 'assets', 'events_detail')).filter(f => f.endsWith('.json')).sort();
        for (const f of files) {
            for (const ev of ctx.readJson(`assets/events_detail/${f}`)) {
                if (!detailById.has(ev.id)) detailById.set(ev.id, ev);
            }
        }

        onActionsByEvent = new Map();
        for (const hook of Object.keys(onActions).sort()) {
            const list = onActions[hook];
            if (!Array.isArray(list)) continue;
            for (const id of list) {
                if (!onActionsByEvent.has(id)) onActionsByEvent.set(id, new Set());
                onActionsByEvent.get(id).add(hook);
            }
        }

        chainIndex = loadChainIndex();
        chainIndex.build(relationships);
        chainDepths = new Map();

        chainRefs = new Map();
        for (const id of sortIds([...detailById.keys()])) {
            const found = new Set();
            collectChainIds(detailById.get(id), found);
            for (const c of found) {
                if (!chainRefs.has(c)) chainRefs.set(c, []);
                chainRefs.get(c).push(id);
            }
        }

        const dm = ctx.runtime && ctx.runtime.DataManager;
        if (dm && typeof dm.loadPicturesMap === 'function') {
            await dm.loadPicturesMap();
            getPictureUrl = (g) => dm.getPictureUrl(g);
        } else {
            const pm = ctx.readJson('assets/pictures_map.json');
            getPictureUrl = (g) => {   // copy of DataManager.getPictureUrl (js/data.js)
                if (!g) return null;
                let e = pm[g];
                if (!e) e = pm[g + '+Era'] || pm[g + 'Era'];
                if (!e && g.startsWith('GFX_')) e = pm['sth_' + g];
                return e ? `pictures/${e.texture_name}.webp` : null;
            };
        }

        const items = [];
        for (const se of ctx.searchIndex) {
            if (se.m !== 'events' || se.t !== 'event') continue;
            const entry = indexById.get(se.id);
            const ev = detailById.get(se.id);
            if (!entry || !ev) throw new Error(`events: ${se.id} is in search_index but not in events_index/events_detail`);
            const name = eventName(entry);
            const flags = [];
            if (ev.hide_window) flags.push('hidden');
            if (ev.is_triggered_only) flags.push('triggered only');
            if (ev.fire_only_once) flags.push('fires once');
            const nOpt = (ev.options || []).length;
            const ns = entry.ns || '';
            const q = [];
            if (ns) q.push(`namespace=${encodeURIComponent(ns)}`);
            q.push(`selectedEvent=${encodeURIComponent(se.id)}`);
            items.push({
                m: 'events', t: 'event', id: se.id,
                name,
                group: [ns || NO_NAMESPACE],
                sortKey: idSortKey(se.id),
                summary: [`${typeLabel(ev.type)} event`, `${nOpt} option${nOpt === 1 ? '' : 's'}`, ...flags].join(', '),
                humanUrl: `events.html?${q.join('&')}`,
                data: { entry, ev },
            });
        }
        return items;
    },

    render(item, page) {
        const { entry, ev } = item.data;
        const ui = (k) => I18n.ui(k);
        const out = [];
        const handled = new Set();
        const use = (...keys) => keys.forEach(k => handled.add(k));
        const evRef = (id) => page.ref('events', 'event', id);
        const options = Array.isArray(ev.options) ? ev.options : [];

        // --- Properties (detail-panel meta badges + list card) ---
        use('id', 'type', 'namespace', 'title_key', 'picture', 'is_triggered_only', 'hide_window',
            'fire_only_once', 'diplomatic', 'source_file', 'location', 'base', 'set_flags');
        const props = [];
        props.push(`**Event type:** ${escapeMd(typeLabel(ev.type))} (${code(ev.type)})`);
        const nsName = ev.namespace || entry.ns || '';
        if (nsName) {
            const meta = namespaces[nsName];
            let l = `**Namespace:** ${code(nsName)}`;
            if (meta) l += ` (faction: ${escapeMd(meta.faction || 'generic')}, category: ${escapeMd(meta.category || 'misc')}, ${formatInt(meta.event_count || 0)} events)`;
            props.push(l);
        } else {
            props.push('**Namespace:** none');
        }
        const title = locText(ev.title_key);
        if (ev.title_key) {
            props.push(title
                ? `**Title:** ${escapeMd(title)} (text key ${code(ev.title_key)})`
                : item.name !== ev.id
                    ? `**Title:** ${escapeMd(item.name)} (as shown in the wiki's event list; text key ${code(ev.title_key)})`
                    : `**Title text key:** ${code(ev.title_key)} (this key has no text in the game's localisation files)`);
        } else {
            const ni = eventNameInfo(entry);
            props.push(ni.key
                ? `**Title:** none in the event data; the wiki's event list names it after the localisation key ${code(ni.key)}`
                : item.name === ev.id
                    ? '**Title:** none (no event window title; named by its ID)'
                    : '**Title:** none in the event data (name taken from the event list)');
        }
        props.push(`**Triggered only:** ${ev.is_triggered_only ? 'Yes (fires only when another event, effect or on_action calls it)' : 'No (can fire on its own when its trigger conditions are met)'}`);
        props.push(`**Hidden:** ${ev.hide_window ? 'Yes (no event window is shown to the player)' : 'No (shows an event window)'}`);
        props.push(`**Fires only once:** ${ev.fire_only_once ? 'Yes' : 'No'}`);
        if (ev.diplomatic) props.push('**Diplomatic:** Yes (diplomatic event window)');
        if (ev.location) props.push(`**Location scope:** ${code(ev.location)}`);
        if (ev.base) props.push(`**Based on event:** ${evRef(ev.base)} (inherits its definition)`);
        if (ev.picture) {
            const url = getPictureUrl(ev.picture);
            let l = `**Picture:** ${code(ev.picture)}`;
            if (url && fs.existsSync(path.join(REPO_ROOT, url))) l += ` ([image](${page.siteUrl(url)}))`;
            props.push(l);
        }
        if (ev.source_file) props.push(`**Source file:** ${code(ev.source_file)}`);
        out.push(`## Properties\n\n${bullets(props)}`);

        // --- Description(s) ---
        use('desc_keys');
        const descs = Array.isArray(ev.desc_keys) ? ev.desc_keys : [];
        if (descs.length) {
            // One "##" section per variant, so very long events split cleanly between variants.
            const descTitle = escapeMd(ui('ui.event.description'));
            const multi = descs.length > 1;
            if (multi) out.push(`## ${descTitle} (${descs.length} variants)\n\nThe event text has ${descs.length} variants; a variant with a condition is only used when its condition is met.`);
            descs.forEach((d, i) => {
                const lines = [multi ? `## ${descTitle} variant ${i + 1} of ${descs.length}` : `## ${descTitle}`];
                const text = d && d.text ? LOC.multi(d.text) : '';
                if (text) {
                    lines.push(paragraphs(text));
                } else if (d && d.text) {
                    lines.push(`Text key ${code(d.text)} (this key has no text in the game's localisation files).`);
                } else {
                    lines.push('No text of its own (the text is chosen inside the condition below).');
                }
                if (d && d.trigger && !(Array.isArray(d.trigger) && !d.trigger.length)) {
                    const md = humanizeMd(page, d.trigger, 'trigger');
                    if (md) lines.push(`**${escapeMd(ui('ui.event.condition'))}** (this text is used if):\n\n${md}`);
                }
                const rest = page.remainingFields(d, ['text', 'trigger'], { level: 3, prefix: 'Description: ' });
                if (rest) lines.push(rest);
                out.push(lines.join('\n\n'));
            });
        }

        // --- Trigger, immediate (dualView blocks) ---
        const block = (key, uiKey, intro) => {
            use(key);
            const b = ev[key];
            if (!b || (Array.isArray(b) && !b.length)) return;
            const md = humanizeMd(page, b, key);
            if (md) out.push(`## ${escapeMd(ui(uiKey))}\n\n${intro ? intro + '\n\n' : ''}${md}`);
        };
        block('trigger', 'ui.event.trigger_conditions', 'The event can only fire if:');
        block('immediate', 'ui.event.immediate_effects', 'Executed as soon as the event fires, before the player picks an option:');

        // --- Options ---
        use('options');
        if (options.length) {
            const anyUnresolved = options.some(o => optionName(o).some(n => n.key && !n.text));
            const overview = options.map((o, i) => `${i + 1}. ${optionNameMd(o) || escapeMd(ui('ui.misc.unnamed'))}`);
            let head = `## ${escapeMd(ui('ui.event.options'))} (${options.length})\n\n${overview.join('\n')}`;
            if (anyUnresolved) head += '\n\nAn option name shown in code is the localisation key of the button text; that key has no text in the game\'s localisation files.';
            out.push(head);
            options.forEach((o, i) => {
                const parts = [`## Option ${i + 1} of ${options.length}: ${optionNameMd(o) || escapeMd(ui('ui.misc.unnamed'))}`];
                const names = optionName(o);
                if (Array.isArray(o.name_key)) {
                    // name = { text = ... trigger = { ... } }: a button text with a condition.
                    // (The human page joins these as "text / [object Object]".)
                    const lines = [];
                    for (const n of o.name_key) {
                        if (n && typeof n === 'object' && typeof n.text === 'string') {
                            const t = locText(n.text);
                            lines.push(`Button text: ${t ? `${escapeMd(t)} (key ${code(n.text)})` : code(n.text)}`);
                        } else if (typeof n === 'string') {
                            const t = locText(n);
                            lines.push(`Button text: ${t ? `${escapeMd(t)} (key ${code(n)})` : code(n)}`);
                        }
                        if (n && typeof n === 'object' && n.trigger) {
                            const md = humanizeMd(page, n.trigger, 'trigger');
                            if (md) lines.push(`This button text is used if:\n\n${md}`);
                        }
                    }
                    parts.push(lines.join('\n\n'));
                } else if (names[0].key && names[0].text) {
                    parts.push(`Button text key: ${code(names[0].key)}`);
                }
                if (o.custom_tooltip) {
                    const tt = locText(o.custom_tooltip);
                    parts.push(tt
                        ? `**Tooltip:** *${escapeMd(tt)}* (key ${code(o.custom_tooltip)})`
                        : `**Tooltip text key:** ${code(o.custom_tooltip)} (this key has no text in the game's localisation files)`);
                }
                const sub = (key, title, intro) => {
                    const b = o[key];
                    if (!b || (Array.isArray(b) && !b.length)) return;
                    const md = humanizeMd(page, b, key);
                    if (md) parts.push(`### ${escapeMd(title)}\n\n${intro ? intro + '\n\n' : ''}${md}`);
                };
                sub('allow', ui('ui.event.requires'), 'The option can only be picked if:');
                sub('trigger', ui('ui.event.shows_if'), 'The option is only shown if:');
                sub('effects', ui('ui.event.effects') || 'Effects');
                if (o.ai_chance && !(Array.isArray(o.ai_chance) && !o.ai_chance.length)) {
                    // Not shown on the human page; rendered with humanize's weight summary.
                    const md = humanizeMd(page, o.ai_chance, 'ai_weight');
                    if (md) parts.push(`### AI weight\n\nHow likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):\n\n${md}`);
                }
                if (Array.isArray(o.triggered_events) && o.triggered_events.length) {
                    parts.push(`### Triggers events\n\n${bullets(sortIds(o.triggered_events).map(evRef))}`);
                }
                if (Array.isArray(o.set_flags) && o.set_flags.length) {
                    parts.push(`### Flags set\n\n${[...new Set(o.set_flags)].sort(compareKeys).map(code).join(', ')}`);
                }
                const rest = page.remainingFields(o, ['name_key', 'allow', 'trigger', 'ai_chance', 'effects',
                    'triggered_events', 'custom_tooltip', 'set_flags'], { level: 3, prefix: 'Option: ' });
                if (rest) parts.push(rest);
                out.push(parts.join('\n\n'));
            });
        }

        // --- After, MTTH ---
        block('after', 'ui.event.after_effects', 'Executed after the player has picked an option (whichever it is):');
        block('mean_time_to_happen', 'ui.event.mtth', null);

        // --- On-actions ---
        use('on_actions');
        const hooks = new Set([...(ev.on_actions || []), ...(onActionsByEvent.get(ev.id) || [])]);
        if (hooks.size) {
            out.push(`## ${escapeMd(ui('ui.event.on_actions'))}\n\nThe game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):\n\n${bullets([...hooks].sort(compareKeys).map(code))}`);
        }

        // --- Triggered by (with the option of the source event that fires it) ---
        use('triggered_by');
        const by = sortIds(ev.triggered_by || []);
        if (by.length) {
            const lines = by.map(src => {
                let l = evRef(src);
                const s = detailById.get(src);
                if (s) {
                    const via = [];
                    (s.options || []).forEach((o, i) => {
                        if ((o.triggered_events || []).includes(ev.id)) via.push(`option ${i + 1} "${escapeMd(optionNamePlain(o))}"`);
                    });
                    // Event-level triggered_events lists every event fired anywhere in the source
                    // (options included); only call it "own effects" when no option fires it.
                    if (!via.length && (s.triggered_events || []).includes(ev.id)) via.push('its own effects (not a specific option)');
                    if (via.length) l += ` - via ${via.join(', ')}`;
                }
                return l;
            });
            out.push(`## ${escapeMd(ui('ui.event.triggered_by'))} (${by.length})\n\nEvents that fire this event:\n\n${bullets(lines)}`);
        }

        // --- Triggers (with where in this event) ---
        use('triggers_events', 'triggered_events');
        const trg = sortIds([...(ev.triggers_events || []), ...(ev.triggered_events || []),
            ...options.flatMap(o => o.triggered_events || [])]);
        if (trg.length) {
            const lines = trg.map(t => {
                const via = [];
                options.forEach((o, i) => { if ((o.triggered_events || []).includes(t)) via.push(`option ${i + 1}`); });
                if (!via.length && (ev.triggered_events || []).includes(t)) via.push('the event\'s own effects (not a specific option)');
                return via.length ? `${evRef(t)} - from ${via.join(', ')}` : evRef(t);
            });
            out.push(`## ${escapeMd(ui('ui.event.triggers'))} (${trg.length})\n\nEvents this event fires:\n\n${bullets(lines)}`);
        }

        // --- Event chain (sidebar chain navigation, js/chain-index.js) ---
        const chain = chainIndex.getChain(ev.id);
        if (chain) {
            const { depth, parent } = chainDepthInfo(chain);
            const lines = [];
            lines.push(`Part of a chain of ${formatInt(chain.size)} events linked by triggering. Chain start: ${evRef(chain.root)}${chain.root === ev.id ? ' (this event)' : ''}; this event is at depth ${depth.has(ev.id) ? depth.get(ev.id) : 'unknown'}.`);
            const memberLine = (id) => {
                const d = depth.has(id) ? depth.get(id) : '?';
                return `depth ${d}: ${evRef(id)}${id === ev.id ? ' <- **this event**' : ''}`;
            };
            if (chain.size <= CHAIN_FULL_LIST_MAX || chain.root === ev.id) {
                lines.push(`All members in chain order (start first, then along "triggers" links; depth = link steps from the start):\n\n${bullets(chain.members.map(memberLine))}`);
            } else {
                const pathIds = [];
                for (let cur = ev.id; cur !== undefined; cur = parent.get(cur)) {
                    pathIds.unshift(cur);
                    if (cur === chain.root) break;
                }
                lines.push(`Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):\n\n${bullets(pathIds.map(memberLine))}`);
            }
            out.push(`## ${escapeMd(ui('ui.event.event_chain'))}\n\n${lines.join('\n\n')}`);
        }

        // --- Situation-log event chains (assets/event_chains.json) referenced by this event ---
        const refChains = new Set();
        collectChainIds(ev, refChains);
        if (refChains.size) {
            const parts = [];
            for (const cid of [...refChains].sort(compareKeys)) {
                const c = eventChains[cid];
                const l = [];
                const t = locText(c.title);
                const d = locText(c.desc);
                l.push(`**Title:** ${t ? escapeMd(t) : 'none in the data'}`);
                if (d) l.push(`**Description:** ${escapeMd(d)}`);
                if (c.is_priority) l.push('**Priority chain:** Yes');
                if (Array.isArray(c.counters) && c.counters.length) {
                    l.push(`**Counters:** ${c.counters.map(x => `${code(x.id)} (goal ${escapeMd(x.max)})`).join(', ')}`);
                }
                if (c.picture) l.push(`**Picture:** ${code(c.picture)}`);
                if (c.source_file) l.push(`**Source file:** ${code(c.source_file)}`);
                const others = (chainRefs.get(cid) || []).filter(id => id !== ev.id);
                if (others.length) l.push(`**Other events referring to it (${others.length}):** ${others.map(evRef).join(', ')}`);
                parts.push(`### ${code(cid)}\n\n${bullets(l)}`);
            }
            out.push(`## Situation log event chains\n\nThis event starts, advances, checks or ends these situation-log event chains (quest entries):\n\n${parts.join('\n\n')}`);
        }

        // --- Flags set anywhere in this event (pipeline summary) ---
        const flags = [...new Set(ev.set_flags || [])].sort(compareKeys);
        if (flags.length) out.push(`## Flags set by this event\n\n${flags.map(code).join(', ')}`);

        // --- Anything else in the data ---
        const rest = page.remainingFields(ev, handled);
        if (rest) out.push(rest);

        return out.join('\n\n');
    },
};
