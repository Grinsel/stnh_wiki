// Shared helpers for the governance areas (everything on governments.html,
// search_index module "governments"): governments, civics, traditions,
// councilors, edicts, policies, ascension_perks, authorities.
//
// Mirrors js/pages/governments.js: the list row (renderAll), the detail panel
// (showDetail) and the tradition overlay (buildTraditionOverlayHtml). Every
// condition/modifier block goes through Humanize.humanizeBlock with the same
// label the page passes to SharedRender.dualView.
//
// Not a page module itself (file name starts with "_", ignored by discovery).
import { escapeMd, paragraphs, code, bullets, compareKeys } from '../lib/markdown.mjs';

export const MODULE = 'governments';

/** search_index type -> data file, governments.html tab, plural label. Order = page tab order. */
export const GOV_TYPES = {
    government:     { file: 'governments',     tab: 'governments', plural: 'Governments' },
    civic:          { file: 'civics',          tab: 'civics',      plural: 'Civics' },
    authority:      { file: 'authorities',     tab: 'authorities', plural: 'Authorities' },
    policy:         { file: 'policies',        tab: 'policies',    plural: 'Policies' },
    edict:          { file: 'edicts',          tab: 'edicts',      plural: 'Edicts' },
    councilor:      { file: 'councilors',      tab: 'councilors',  plural: 'Councilors' },
    tradition:      { file: 'traditions',      tab: 'traditions',  plural: 'Traditions' },
    ascension_perk: { file: 'ascension_perks', tab: 'perks',       plural: 'Ascension perks' },
};
const TYPE_ORDER = Object.keys(GOV_TYPES);

/** Plural labels for search_index types of other modules (mentions). */
const OTHER_PLURAL = {
    technology: 'Technologies', trait: 'Traits', empire: 'Empires', resource: 'Resources',
    job: 'Jobs', ship: 'Ship types', component: 'Ship components', building: 'Buildings',
    district: 'Districts', event: 'Events', deposit: 'Deposits', megastructure: 'Megastructures',
    relic: 'Relics', anomaly: 'Anomalies', archaeology: 'Archaeological sites',
};

/** Readable names of the top-level data fields (used in "mentioned in" notes). */
export const FIELD_LABELS = {
    possible: 'requirements', potential: 'potential', allow: 'allow', weight: 'weight',
    random_weight: 'random weight', ai_weight: 'AI weight', modifier: 'modifiers',
    on_enabled: 'on enabled', tradition_swap: 'tradition swaps', options: 'policy options',
    is_leader_possible: 'leader requirements', civic: 'civic', required_traditions: 'required traditions',
    required_technologies: 'prerequisites', prerequisites: 'prerequisites', playable: 'playable',
    resources: 'resources', required_flags: 'required empire flags', set_flags: 'set flags',
};

/** Fields never scanned for mentions (identity, files, tradition tree names that collide with other ids). */
const NO_SCAN = new Set(['id', 'name_key', 'icon', 'icon_dir', 'source_file', 'tree', 'role', 'ruler_title', 'ruler_title_female']);
/** Fields whose references already get their own linked section (not repeated under "Mentions"). */
const OWN_SECTION = new Set(['prerequisites', 'required_technologies', 'required_traditions', 'civic']);

let state = null;

const key = (t, id) => `${t}\u0000${id}`;

/**
 * Load all eight governance files once (shared by the eight area modules).
 * Must run while I18n holds the 'governments' loc module (all eight modules
 * declare locModules ['governments']), because names are resolved here exactly
 * like governments.js: item.name = I18n.t(item.name_key) || item.id.
 */
export function loadGovernance(ctx) {
    if (state) return state;
    const raw = {};
    const byId = {};
    const names = new Map();
    for (const t of TYPE_ORDER) {
        const list = ctx.readJson(`assets/${GOV_TYPES[t].file}.json`);
        raw[t] = list;
        byId[t] = new Map(list.map(x => [x.id, x]));
        for (const x of list) names.set(key(t, x.id), ctx.I18n.t(x.name_key) || x.id);
    }

    // id -> [{m, t}] of every search_index entry (for mention links).
    const siById = new Map();
    for (const e of ctx.searchIndex) {
        if (!siById.has(e.id)) siById.set(e.id, []);
        siById.get(e.id).push({ m: e.m, t: e.t });
    }

    // Mentions: string values (and resource keys) inside an item's data that are
    // ids of other wiki entries. Values without "_" or "." only count when they
    // are resources ("energy", "unity"); this avoids words like "default".
    const out = new Map();   // key(t,id) -> Map(refKey -> {m, t, id, fields:Set})
    const inc = new Map();   // key(t,id) of a governance item -> Map(srcKey -> {t, id, fields:Set})
    const accept = (s, hit) => (/[_.]/.test(s) || (hit.m === 'economy' && hit.t === 'resource'));
    for (const t of TYPE_ORDER) {
        for (const x of raw[t]) {
            const mine = new Map();
            const note = (s, field, asKey) => {
                const hits = siById.get(s);
                if (!hits) return;
                for (const h of hits) {
                    if (h.m === MODULE && h.t === t && s === x.id) continue;
                    if (asKey && !(h.m === 'economy' && h.t === 'resource')) continue;
                    if (!accept(s, h)) continue;
                    const rk = `${h.m}\u0000${h.t}\u0000${s}`;
                    if (!mine.has(rk)) mine.set(rk, { m: h.m, t: h.t, id: s, fields: new Set() });
                    mine.get(rk).fields.add(field);
                }
            };
            const walk = (v, field) => {
                if (v === null || v === undefined) return;
                if (typeof v === 'string') { note(v, field, false); return; }
                if (typeof v !== 'object') return;
                if (Array.isArray(v)) { for (const y of v) walk(y, field); return; }
                for (const [k, y] of Object.entries(v)) { note(k, field, true); walk(y, field); }
            };
            for (const [f, v] of Object.entries(x)) if (!NO_SCAN.has(f)) walk(v, f);
            out.set(key(t, x.id), mine);
            for (const r of mine.values()) {
                if (r.m !== MODULE || !GOV_TYPES[r.t]) continue;
                const tk = key(r.t, r.id);
                if (!inc.has(tk)) inc.set(tk, new Map());
                const sk = key(t, x.id);
                if (!inc.get(tk).has(sk)) inc.get(tk).set(sk, { t, id: x.id, fields: new Set() });
                for (const f of r.fields) inc.get(tk).get(sk).fields.add(f);
            }
        }
    }

    // Empire start setups (assets/cross_references.json empire_refs): value -> [{empire, field}].
    const empireRefs = new Map();
    const er = (ctx.readJson('assets/cross_references.json').empire_refs) || {};
    for (const empire of Object.keys(er)) {
        const ref = er[empire] || {};
        for (const field of ['government', 'authority', 'origin', 'civics']) {
            const vals = Array.isArray(ref[field]) ? ref[field] : (ref[field] ? [ref[field]] : []);
            for (const v of vals) {
                if (!empireRefs.has(v)) empireRefs.set(v, []);
                empireRefs.get(v).push({ empire, field });
            }
        }
    }

    state = { raw, byId, names, out, inc, empireRefs };
    return state;
}

export function govName(t, id) {
    return state.names.get(key(t, id)) || id;
}

/** governments.html URL that opens this entry (AppState: tab + select). */
export function humanUrl(t, id) {
    return `governments.html?tab=${GOV_TYPES[t].tab}&select=${encodeURIComponent(id)}`;
}

/** Description exactly like the page (I18n.t(id + '_desc')), else the name_key variant. */
export function description(ctx, x) {
    const k1 = `${x.id}_desc`;
    const d1 = ctx.I18n.t(k1);
    if (d1 && d1 !== k1) return { text: d1, key: k1 };
    if (x.name_key && x.name_key !== x.id) {
        const k2 = `${x.name_key}_desc`;
        const d2 = ctx.I18n.t(k2);
        if (d2 && d2 !== k2) return { text: d2, key: k2 };
    }
    return null;
}

export function descriptionSection(ctx, x) {
    const d = description(ctx, x);
    if (!d) return '';
    const note = d.key !== `${x.id}_desc` ? `\n\n(Text from localisation key ${code(d.key)}; the interactive page looks up ${code(x.id + '_desc')} and shows no description for this entry.)` : '';
    return `## Description\n\n${paragraphs(d.text)}${note}`;
}

/** True when a block holds no scalar value at all (e.g. {modifier: []}): nothing to show. */
function isEmptyBlock(b) {
    if (b === null || b === undefined || b === '') return true;
    if (Array.isArray(b)) return b.every(isEmptyBlock);
    if (typeof b === 'object') return Object.values(b).every(isEmptyBlock);
    return false;
}

/**
 * One humanized block as a section, like SharedRender.dualView(block, label).
 * @param {string} heading   section heading (Markdown heading text, plain)
 * @param {string} label     label passed to humanizeBlock (page label; weight labels give the summary form)
 * @param {string} [intro]   one plain sentence explaining what the block means
 * @param {number} [level=2]
 */
export function blockSection(page, heading, block, label, intro, level = 2) {
    if (isEmptyBlock(block)) return '';
    const md = page.humanize(block, label);
    if (!md || !md.trim()) return '';
    const h = '#'.repeat(level);
    let s = `${h} ${escapeMd(heading)}\n\n`;
    if (intro) s += `${escapeMd(intro)}\n\n`;
    s += md;
    return s;
}

/** Technology links (SharedRender.techLinks). */
export function techSection(page, heading, ids, intro) {
    const list = Array.isArray(ids) ? ids.filter(Boolean) : [];
    if (!list.length) return '';
    return `## ${escapeMd(heading)}\n\n${intro ? escapeMd(intro) + '\n\n' : ''}${bullets(list.map(id => page.ref('tech', 'technology', id)))}`;
}

export function govRef(page, t, id, text) {
    return page.ref(MODULE, t, id, text);
}

function typePlural(m, t) {
    if (m === MODULE && GOV_TYPES[t]) return GOV_TYPES[t].plural;
    return OTHER_PLURAL[t] || t;
}

function fieldNote(fields) {
    const labels = [...fields].map(f => FIELD_LABELS[f] || f.replace(/_/g, ' ')).sort(compareKeys);
    return labels.length ? ` - in: ${escapeMd(labels.join(', '))}` : '';
}

function groupedLines(page, list, lineFor) {
    const byType = new Map();
    for (const r of list) {
        const k = `${r.m}\u0000${r.t}`;
        if (!byType.has(k)) byType.set(k, []);
        byType.get(k).push(r);
    }
    const typeRank = (k) => {
        const [m, t] = k.split('\u0000');
        const i = m === MODULE ? TYPE_ORDER.indexOf(t) : -1;
        return i >= 0 ? [0, i, ''] : [1, 0, typePlural(m, t)];
    };
    const keys = [...byType.keys()].sort((a, b) => compareKeys(typeRank(a), typeRank(b)));
    const parts = [];
    for (const k of keys) {
        const rows = byType.get(k).map(r => ({ r, name: page.nameOf(r.m, r.t, r.id) }))
            .sort((a, b) => compareKeys([a.name, a.r.id], [b.name, b.r.id]));
        const [m, t] = k.split('\u0000');
        parts.push(`### ${escapeMd(typePlural(m, t))} (${rows.length})\n\n${bullets(rows.map(x => lineFor(x.r, x.name)))}`);
    }
    return parts.join('\n\n');
}

/**
 * Cross-reference sections:
 *  - "Mentioned in this entry": wiki entries whose ids appear in this entry's
 *    conditions/effects (links for what the humanized text names in prose),
 *  - "Referenced by": governance entries whose data mention this entry,
 *  - "Empires starting with this": cross_references.json empire_refs.
 */
export function crossRefSections(page, t, id) {
    const parts = [];
    const mine = state.out.get(key(t, id));
    if (mine && mine.size) {
        const list = [...mine.values()]
            .map(r => ({ ...r, fields: new Set([...r.fields].filter(f => !OWN_SECTION.has(f))) }))
            .filter(r => r.fields.size);
        if (list.length) {
            parts.push(`## Mentioned in this entry (${list.length})\n\nOther wiki entries whose IDs appear in this entry's conditions, effects or weights:\n\n`
                + groupedLines(page, list, (r, name) => `${page.ref(r.m, r.t, r.id, name)}${fieldNote(r.fields)}`));
        }
    }
    const inc = state.inc.get(key(t, id));
    if (inc && inc.size) {
        const list = [...inc.values()].map(r => ({ m: MODULE, t: r.t, id: r.id, fields: r.fields }));
        parts.push(`## Referenced by (${list.length})\n\nGovernance entries (governments, civics, authorities, policies, edicts, councilors, traditions, ascension perks) whose data mention this entry:\n\n`
            + groupedLines(page, list, (r, name) => `${page.ref(r.m, r.t, r.id, name)}${fieldNote(r.fields)}`));
    }
    const emp = state.empireRefs.get(id);
    if (emp && emp.length) {
        const rows = emp.map(e => ({ e, name: page.nameOf('empires', 'empire', e.empire) }))
            .sort((a, b) => compareKeys([a.name, a.e.empire, a.e.field], [b.name, b.e.empire, b.e.field]));
        parts.push(`## Empires starting with this (${rows.length})\n\nPredefined empires whose start setup uses this entry (assets/cross\\_references.json, empire\\_refs):\n\n`
            + bullets(rows.map(x => `${page.ref('empires', 'empire', x.e.empire, x.name)} - as ${escapeMd(x.e.field === 'civics' ? 'civic' : x.e.field)}`)));
    }
    return parts.join('\n\n');
}

export function propsSection(lines, heading = 'Properties') {
    const l = lines.filter(Boolean);
    return l.length ? `## ${heading}\n\n${bullets(l)}` : '';
}

export const yesNo = (v) => (v ? 'Yes' : 'No');

/** Join non-empty sections. */
export function join(parts) {
    return parts.filter(p => p && String(p).trim()).join('\n\n');
}

/** Standard ItemSpec fields. */
export function baseSpec(t, x) {
    return {
        m: MODULE, t, id: x.id,
        name: govName(t, x.id),
        humanUrl: humanUrl(t, x.id),
        data: x,
    };
}

/** Leader classes as shown in the list row ("official, commander"). */
export function leaderClasses(x) {
    return Array.isArray(x.leader_class) ? x.leader_class.filter(Boolean) : [];
}

export { escapeMd, code, bullets, paragraphs, compareKeys };
