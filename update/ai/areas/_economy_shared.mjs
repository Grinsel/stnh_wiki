// Shared helpers for the economy.html areas (buildings, districts, jobs, deposits,
// resources). Not an area module itself (files starting with "_" are skipped by
// discovery).
//
// Mirrors js/pages/economy-hub.js (detail panel buildItemDetailHtml, list rows in
// renderAll, resource sections buildResourceProducerSections) and
// js/shared-render.js (dualView -> Humanize.humanizeBlock with the same label).
// Wording of labels comes from the same UI strings (I18n.ui) where the page uses them.
import { escapeMd, paragraphs, code, bullets, compareKeys } from '../lib/markdown.mjs';

/** Same loc modules as economy.html: setLanguageForModule('buildings') + merge economy, megastructures, governments. */
export const LOC_MODULES = ['buildings', 'economy', 'megastructures', 'governments'];

/** search_index (m, t) of the five economy types handled here. */
export const PAIR = {
    building: ['buildings', 'building'],
    district: ['buildings', 'district'],
    job: ['economy', 'job'],
    deposit: ['economy', 'deposit'],
    resource: ['economy', 'resource'],
};

/** Module key used in assets/resource_producers.json -> search_index (m, t). Same set as MODULE_TO_LINK_KIND in economy-hub.js. */
export const RI_MODULE_PAIR = {
    buildings: ['buildings', 'building'],
    districts: ['buildings', 'district'],
    jobs: ['economy', 'job'],
    deposits: ['economy', 'deposit'],
    megastructures: ['megastructures', 'megastructure'],
    relics: ['megastructures', 'relic'],
    edicts: ['governments', 'edict'],
    traditions: ['governments', 'tradition'],
    ascension_perks: ['governments', 'ascension_perk'],
    governments: ['governments', 'government'],
    civics: ['governments', 'civic'],
    authorities: ['governments', 'authority'],
};

/** Group labels and their order, copy of PRODUCER_LABELS in economy-hub.js. */
export const PRODUCER_LABELS = {
    buildings: 'Buildings',
    districts: 'Districts',
    jobs: 'Jobs',
    deposits: 'Deposits',
    megastructures: 'Megastructures',
    relics: 'Relics',
    edicts: 'Edicts',
    traditions: 'Traditions',
    ascension_perks: 'Ascension Perks',
    governments: 'Governments',
    civics: 'Civics',
    authorities: 'Authorities',
};

/** Human page URL (economy.html reads ?tab= and ?select=<id> and opens the detail panel). */
export function humanUrl(tab, id) {
    return `economy.html?tab=${encodeURIComponent(tab)}&select=${encodeURIComponent(id)}`;
}

// ---------------------------------------------------------------------------
// Shared data (built once per process; all five areas use the same loc modules)
// ---------------------------------------------------------------------------

let S = null;

/** Load the shared data. Idempotent; call from every area's load(). */
export function initShared(ctx) {
    if (S) return S;
    const read = (f) => ctx.readJson(`assets/${f}.json`);
    S = {
        buildings: read('buildings'),
        districts: read('districts'),
        jobs: read('jobs'),
        deposits: read('deposits'),
        resources: read('resources'),
        resourceIndex: read('resource_producers'),
    };
    S.jobById = new Map(S.jobs.map(j => [j.id, j]));
    S.resourceById = new Map(S.resources.map(r => [r.id, r]));

    // Upgrade chains: buildings.upgrades (identical to cross_references.json building_upgrades).
    S.upgradedFrom = new Map();
    for (const b of S.buildings) for (const u of b.upgrades || []) {
        if (!S.upgradedFrom.has(u)) S.upgradedFrom.set(u, []);
        S.upgradedFrom.get(u).push(b.id);
    }
    S.buildingById = new Map(S.buildings.map(b => [b.id, b]));

    // Jobs provided (job_<id>_add in modifier blocks) and the reverse "provided by".
    S.providedBy = new Map();   // job id -> [{ kind, id, value, block }]
    for (const [kind, list] of [['building', S.buildings], ['district', S.districts], ['deposit', S.deposits]]) {
        for (const x of list) for (const j of jobsProvided(x)) {
            if (!S.providedBy.has(j.job)) S.providedBy.set(j.job, []);
            S.providedBy.get(j.job).push({ kind, id: x.id, value: j.value, block: j.block });
        }
    }

    // Modifier links of the resource index, keyed by "owner_module|owner_id" (resource ids sorted).
    S.modsByOwner = new Map();
    const byRes = (S.resourceIndex && S.resourceIndex.by_resource) || {};
    for (const rid of Object.keys(byRes).sort()) {
        for (const m of byRes[rid].modifiers || []) {
            const k = `${m.owner_module}|${m.owner_id}`;
            if (!S.modsByOwner.has(k)) S.modsByOwner.set(k, []);
            S.modsByOwner.get(k).push({ resource: rid, ...m });
        }
    }
    return S;
}

export function shared() {
    if (!S) throw new Error('_economy_shared: initShared(ctx) not called');
    return S;
}

// ---------------------------------------------------------------------------
// Text helpers
// ---------------------------------------------------------------------------

/** Display name exactly as economy-hub.js: I18n.t(name_key) || id. */
export function itemName(ctx, raw) {
    return ctx.I18n.t(raw.name_key) || raw.id;
}

/** Building category label, copy of getCategoryLabel() in economy-hub.js. */
const BLD_CAT_KEYS = {
    amenity: 'ui.bld_cat.amenity', army: 'ui.bld_cat.army', government: 'ui.bld_cat.government',
    manufacturing: 'ui.bld_cat.manufacturing', pop_assembly: 'ui.bld_cat.pop_assembly',
    research: 'ui.bld_cat.research', resource: 'ui.bld_cat.resource', trade: 'ui.bld_cat.trade',
    unity: 'ui.bld_cat.unity',
};
export function buildingCategoryLabel(ctx, key) {
    return BLD_CAT_KEYS[key] ? ctx.I18n.ui(BLD_CAT_KEYS[key]) : key;
}

/** UI string (same as the page); falls back to `fallback` when the key is missing. */
export function ui(ctx, key, fallback) {
    const v = ctx.I18n.ui(key);
    return v && v !== key ? v : fallback;
}

/**
 * Localised text of a key, or '' if the loaded localisation has no entry.
 * "$other_key$" references are resolved (up to 3 levels), Stellaris colour codes (§X ... §!) removed.
 */
export function locText(ctx, key) {
    if (!key) return '';
    let s = ctx.loc(key);
    if (!s) return '';
    for (let i = 0; i < 3 && /\$[A-Za-z0-9_.]+\$/.test(s); i++) {
        s = s.replace(/\$([A-Za-z0-9_.]+)\$/g, (m, k) => {
            const v = ctx.I18n.t(k);
            return v && v !== k ? v : m;
        });
    }
    // Game concept links ['concept_x'] / ['concept_x', 'Shown text'] -> their text.
    s = s.replace(/\['(concept_[A-Za-z0-9_]+)'(?:\s*,\s*'([^']*)')?\]/g, (m, k, shown) => {
        if (shown) return shown;
        const v = ctx.I18n.t(k);
        return v && v !== k ? v : k.slice('concept_'.length).replace(/_/g, ' ');
    });
    return s.replace(/§[A-Za-z0-9!]/g, '');
}

/** Description section (`<name_key>_desc` or an explicit desc key). */
export function descriptionSection(ctx, key) {
    const d = locText(ctx, key);
    return d.trim() ? `## ${ui(ctx, 'ui.detail.description', 'Description')}\n\n${paragraphs(d)}` : '';
}

export function isEmpty(v) {
    if (v === null || v === undefined || v === '') return true;
    if (Array.isArray(v)) return v.length === 0;
    if (typeof v === 'object') return Object.keys(v).length === 0;
    return false;
}

/** Scalar value as text (objects as compact JSON in a code span). */
export function valueText(v) {
    if (v === null || v === undefined) return '';
    if (typeof v === 'boolean') return v ? 'Yes' : 'No';
    if (typeof v === 'object') return code(JSON.stringify(v));
    return escapeMd(String(v));
}

/** "planet_modifier" -> "planet modifier" */
function blockLabel(k) {
    return String(k).replace(/_/g, ' ');
}

/** Signed number like the page's modifier values ("+5", "-2"). */
function signed(v) {
    if (typeof v === 'number') return v >= 0 ? `+${v}` : String(v);
    return String(v);
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

/**
 * A humanized block like a dualView() section: `label` is the same English label the page
 * passes to Humanize.humanizeBlock (so weight blocks get the summary form).
 */
export function humanizeSection(page, block, title, label, intro) {
    if (isEmpty(block)) return '';
    const md = page.humanize(block, label).trim();
    if (!md) return '';
    return `## ${title}\n\n${intro ? intro + '\n\n' : ''}${md}`;
}

/** "Properties"/"Info" list; skips empty values. `rows` = [[label, markdownValue], ...]. */
export function propertiesSection(title, rows) {
    const lines = rows.filter(([, v]) => v !== '' && v !== null && v !== undefined).map(([k, v]) => `**${escapeMd(k)}:** ${v}`);
    return lines.length ? `## ${title}\n\n${bullets(lines)}` : '';
}

/** Tech prerequisites (page: SharedRender.techLinks -> tech.html?focus=<id>). */
export function prerequisitesSection(page, ids, noun) {
    if (!ids || !ids.length) return `## ${ui(page.ctx, 'ui.detail.prerequisites', 'Prerequisites')}\n\nNo technology required.`;
    return `## ${ui(page.ctx, 'ui.detail.prerequisites', 'Prerequisites')} (${ids.length})\n\nAll of these technologies must be researched before the ${noun} becomes available:\n\n`
        + bullets(ids.map(id => page.ref('tech', 'technology', id)));
}

/** Walk a raw item's modifier block for job_<job id>_add entries (data order). */
export function jobsProvided(raw) {
    const out = [];
    const jobIds = S ? S.jobById : null;
    const walk = (v, block) => {
        if (Array.isArray(v)) { for (const x of v) walk(x, block); return; }
        if (!v || typeof v !== 'object') return;
        for (const [k, x] of Object.entries(v)) {
            const m = /^job_(.+)_add$/.exec(k);
            if (m && (!jobIds || jobIds.has(m[1])) && (typeof x !== 'object' || x === null)) out.push({ job: m[1], value: x, block });
            else walk(x, block);
        }
    };
    const mod = raw && raw.modifier;
    if (mod && typeof mod === 'object' && !Array.isArray(mod)) {
        for (const [blk, v] of Object.entries(mod)) walk(v, blk);
    } else if (mod) {
        walk(mod, 'modifier');
    }
    return out;
}

function blockNote(block) {
    return block.startsWith('triggered_') ? `${blockLabel(block)}, only while its condition is met` : blockLabel(block);
}

/** "Jobs provided" for buildings, districts and deposits (from job_<id>_add modifiers). */
export function jobsProvidedSection(page, raw, noun) {
    const list = jobsProvided(raw);
    if (!list.length) return '';
    const lines = list.map(j => `${page.ref(...PAIR.job, j.job)}: ${escapeMd(signed(j.value))} (${escapeMd(blockNote(j.block))})`);
    return `## Jobs provided (${list.length})\n\nJob slots this ${noun} adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):\n\n${bullets(lines)}`;
}

/** Reverse of jobsProvidedSection for a job page. */
export function providedBySection(page, jobId) {
    const list = (shared().providedBy.get(jobId) || []).slice();
    if (!list.length) return '';
    const kinds = [['building', 'Buildings'], ['district', 'Districts'], ['deposit', 'Deposits']];
    const parts = [];
    for (const [kind, label] of kinds) {
        const l = list.filter(x => x.kind === kind).sort((a, b) => compareKeys(a.id, b.id));
        if (!l.length) continue;
        parts.push(`### ${label} (${l.length})\n\n${bullets(l.map(x => `${page.ref(...PAIR[kind], x.id)}: ${escapeMd(signed(x.value))} (${escapeMd(blockNote(x.block))})`))}`);
    }
    return `## Provided by (${list.length})\n\nBuildings, districts and deposits whose modifiers add this job (\`job_${jobId}_add\`):\n\n${parts.join('\n\n')}`;
}

/** Resource reference with the resource's display name. */
export function resourceRef(page, rid) {
    return page.ref(...PAIR.resource, rid);
}

/** Modifier value like fmtModifierValue() in economy-hub.js. */
export function fmtModifierValue(mod) {
    const sign = mod.value >= 0 ? '+' : '';
    const suffix = mod.op === 'mult' ? '%' : '';
    const val = mod.op === 'mult' ? Math.round(mod.value * 100) : mod.value;
    return `${sign}${val}${suffix}`;
}

/** Axis label like the page (ui.resource.axis_*). */
export function axisLabel(ctx, axis) {
    if (axis === 'produces') return ui(ctx, 'ui.resource.axis_output', 'Output');
    if (axis === 'upkeep') return ui(ctx, 'ui.resource.axis_upkeep', 'Upkeep');
    return ui(ctx, 'ui.resource.axis_cost', 'Cost');
}

/**
 * Resource index entry of a producer (assets/resource_producers.json by_producer + the modifier
 * links it owns): what it produces / consumes and which resource modifiers it carries, with links.
 */
export function resourceLinksSection(page, riModule, id, noun) {
    const s = shared();
    const bp = s.resourceIndex.by_producer || {};
    const e = bp[id] && bp[id].module === riModule ? bp[id] : null;
    const parts = [];
    const fmt = (obj, sign) => Object.keys(obj || {}).filter(r => s.resourceById.has(r)).sort()
        .map(r => `${resourceRef(page, r)} ${sign}${escapeMd(String(obj[r]))}`);
    if (e) {
        const p = fmt(e.produces, '+');
        const u = fmt(e.upkeep, '-');
        if (p.length) parts.push(`- **Produces:** ${p.join(', ')}`);
        if (u.length) parts.push(`- **Upkeep:** ${u.join(', ')}`);
    }
    const mods = s.modsByOwner.get(`${riModule}|${id}`) || [];
    if (mods.length) {
        parts.push(`- **Modifies resources (${mods.length}):**\n` + mods.map(m =>
            `  - ${escapeMd(fmtModifierValue(m))} ${escapeMd(axisLabel(page.ctx, m.axis))} of ${resourceRef(page, m.resource)} (${code(m.name)}${m.block ? `, ${escapeMd(blockLabel(m.block))}` : ''})`).join('\n'));
    }
    if (!parts.length) return '';
    return `## Resource links\n\nHow this ${noun} appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):\n\n${parts.join('\n')}`;
}

/**
 * Custom tooltip texts inside condition blocks. Humanize shows `custom_tooltip = <key>` but skips
 * `fail_text` entries; they are listed here with their text.
 */
export function customTooltipSection(page, raw, fields) {
    const found = [];
    const seen = new Set();
    const walk = (v, field) => {
        if (Array.isArray(v)) { for (const x of v) walk(x, field); return; }
        if (!v || typeof v !== 'object') return;
        for (const [k, x] of Object.entries(v)) {
            if ((k === 'fail_text' || k === 'custom_tooltip' || k === 'custom_tooltip_fail' || k === 'text') && typeof x === 'string') {
                const sk = `${field}|${k}|${x}`;
                if (!seen.has(sk)) { seen.add(sk); found.push({ field, k, key: x }); }
            } else {
                walk(x, field);
            }
        }
    };
    for (const [f, label] of fields) if (raw[f]) walk(raw[f], label);
    if (!found.length) return '';
    const kindLabel = { fail_text: 'failure text', custom_tooltip: 'tooltip', custom_tooltip_fail: 'failure tooltip', text: 'text' };
    const lines = found.map(t => {
        const txt = locText(page.ctx, t.key);
        if (!txt) return `${escapeMd(t.field)}, ${kindLabel[t.k]}: ${code(t.key)} (localisation key without text in the game's localisation files)`;
        return `${escapeMd(t.field)}, ${kindLabel[t.k]}: "${escapeMd(txt.replace(/\s+/g, ' ').trim())}" (${code(t.key)})`;
    });
    return `## Custom tooltips (${found.length})\n\nTooltip texts attached to the conditions above (shown in game when a condition applies or fails):\n\n${bullets(lines)}`;
}
