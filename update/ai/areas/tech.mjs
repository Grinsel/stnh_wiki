// Area module: technologies (search_index m="tech", t="technology").
//
// Mirrors what a human sees in the tech tree hover tooltip (js/tech/render.js
// formatTooltip) and the tech list detail panel (js/pages/tech-list.js showDetail):
// name, description, effects (grouped), unlocks (grouped), prerequisites, leads-to,
// properties, species access, faction availability, alternate names.
// Text helpers (name, description, category/area label, effect text) are the
// browser's own functions from js/tech/data.js, imported unmodified.
import { escapeMd, paragraphs, code, bullets, formatInt } from '../lib/markdown.mjs';

const AREA_FILES = ['physics', 'society', 'engineering'];

// tech_item_map module key -> search_index (m, t). Matches WIKI_LINK_MAP in js/shared-render.js.
const ITEM_MAP_TARGET = {
    components: ['ships', 'component'],
    buildings: ['buildings', 'building'],
    districts: ['buildings', 'district'],
    megastructures: ['megastructures', 'megastructure'],
    resources: ['economy', 'resource'],
    edicts: ['governments', 'edict'],
    traits: ['empires', 'trait'],
};

// Unlock type label -> tech_item_map module key (copy of UNLOCK_TYPE_TO_MODULE in js/tech/render.js).
const UNLOCK_TYPE_TO_MODULE = {
    'Building': 'buildings',
    'Ship Type': 'ships',
    'Component': 'components',
    'Megastructure': 'megastructures',
    'District': 'districts',
    'Trait': 'traits',
    'Edict': 'edicts',
};

// Plural labels for "Required by" groups, keyed by search_index type.
const TYPE_PLURAL = {
    component: 'Ship components', ship: 'Ship types', building: 'Buildings', district: 'Districts',
    megastructure: 'Megastructures', resource: 'Resources', edict: 'Edicts', trait: 'Traits',
};

/**
 * Effect category for grouping, copy of determineEffectCategory() in js/tech/render.js
 * (not exported there; render.js is D3 code and is not imported). Keep in sync.
 */
function determineEffectCategory(key) {
    const k = String(key).toLowerCase();
    const has = (...w) => w.some(x => k.includes(x));
    if (has('weapon', 'damage', 'armor', 'hull', 'shield', 'fire', 'evasion', 'accuracy')) return 'Combat';
    if (has('resource', 'mineral', 'energy', 'alloy', 'cost', 'upkeep', 'trade')) return 'Economy';
    if (has('research', 'physics', 'society', 'engineering', 'tech', 'science')) return 'Science';
    if (has('ship', 'fleet', 'naval', 'starbase', 'speed', 'emergency_ftl')) return 'Ships';
    if (has('pop', 'growth', 'happiness', 'amenities', 'stability')) return 'Population';
    return 'Other';
}
const EFFECT_CATEGORY_ORDER = ['Combat', 'Economy', 'Science', 'Ships', 'Population', 'Other'];

/**
 * Effect keys that are not effects: the data pipeline (update/techtree/component_parser.py,
 * create_tech_json_new.py) reads every "key = number" inside the first "modifier = { ... }" it
 * finds, which for many components (and some techs, source "tech_direct") is the
 * `ai_weight` / `weight_modifier` block: "modifier = { factor = 0 <condition> }" or
 * "modifier = { add = 500 ... }". Those are weight factors without their condition, so they are
 * left out of the AI pages. No Stellaris modifier is called just "factor" or "add".
 * (The human tech pages still show them as "+0.00 Factor".)
 */
const WEIGHT_BLOCK_KEYS = new Set(['factor', 'add']);

/**
 * Unlock "names" under the type "Other" that are block names of the game's `prereqfor_desc`
 * (custom = { title = KEY desc = KEY }, also component / ship / diplo_action): the in-game
 * tooltip shows a hand-written unlock entry there. The pipeline keeps only the block name, not
 * the title/desc localisation keys, so the text cannot be resolved from the wiki data.
 */
const PREREQFOR_DESC_KINDS = new Set(['custom', 'component', 'ship', 'diplo_action']);

let techData = null;     // js/tech/data.js (browser ES module)
let techById = null;     // id -> raw tech
let leadsTo = null;      // id -> [child ids]
let requiredBy = null;   // tech id -> [{m, t, id}] from search_index "p" (non-tech entries)
let itemMap = null;      // assets/tech_item_map.json by_tech

function techName(t) {
    return techData.getTechName(t, 'all') || t.name || t.id;
}

function categoryLabel(ctx, slug) {
    return techData.getCategoryLabel(slug);
}

export default {
    area: 'tech',
    title: 'Technologies',
    typeLabel: 'Technology',
    description: 'All research options of the tech tree (physics, society, engineering): cost, tier, prerequisites, effects and unlocks.',
    indexNote: 'Grouped by research area and category; within a group sorted by tier, then name. Each line: name, ID, tier, research cost, flags.',
    covers: [['tech', 'technology']],
    locModules: ['tech'],

    async load(ctx) {
        techData = await ctx.importBrowserModule('js/tech/data.js');
        const all = [];
        for (const a of AREA_FILES) all.push(...ctx.readJson(`assets/tech/technology_${a}.json`));
        techById = new Map(all.map(t => [t.id, t]));
        itemMap = (ctx.readJson('assets/tech_item_map.json').by_tech) || {};

        leadsTo = new Map();
        for (const t of all) for (const p of t.prerequisites || []) {
            if (!leadsTo.has(p)) leadsTo.set(p, []);
            leadsTo.get(p).push(t.id);
        }
        requiredBy = new Map();
        for (const e of ctx.searchIndex) {
            if (e.m === 'tech' || !Array.isArray(e.p)) continue;
            for (const p of e.p) {
                if (!techById.has(p)) continue;
                if (!requiredBy.has(p)) requiredBy.set(p, []);
                requiredBy.get(p).push({ m: e.m, t: e.t, id: e.id });
            }
        }

        return all.map(t => {
            const name = techName(t);
            const cats = (t.category || []).map(c => categoryLabel(ctx, c));
            const flags = [t.is_rare && 'rare', t.is_dangerous && 'dangerous'].filter(Boolean);
            return {
                m: 'tech', t: 'technology', id: t.id,
                name,
                group: [techData.getAreaLabel(t.area) || 'Unknown area', cats.join(', ') || 'Uncategorised'],
                sortKey: [Number(t.tier) || 0, name, t.id],
                summary: [`tier ${t.tier}`, `cost ${formatInt(t.cost)}`, ...flags].join(', '),
                humanUrl: `tech.html?focus=${encodeURIComponent(t.id)}`,
                data: t,
            };
        });
    },

    render(item, page) {
        const t = item.data;
        const ctx = page.ctx;
        const out = [];
        const handled = new Set();
        const use = (...keys) => keys.forEach(k => handled.add(k));
        const techRef = (id) => page.ref('tech', 'technology', id);

        // --- Properties (tooltip + detail panel "Properties" table) ---
        use('id', 'name', 'area', 'category', 'tier', 'cost', 'weight', 'is_rare', 'is_dangerous',
            'is_reverse_engineerable', 'icon', 'required_species');
        const cats = (t.category || []).map(c => categoryLabel(ctx, c));
        const props = [
            `**Area:** ${escapeMd(techData.getAreaLabel(t.area))}`,
            `**Category:** ${escapeMd(cats.join(', ') || 'N/A')}`,
            `**Tier:** ${escapeMd(t.tier)}`,
            `**Research cost:** ${escapeMd(t.cost)}`,
            `**Weight:** ${escapeMd(t.weight)} (base weight for being offered as a research option)`,
            `**Rare:** ${t.is_rare ? 'Yes' : 'No'}`,
            `**Dangerous:** ${t.is_dangerous ? 'Yes' : 'No'}`,
            `**Reverse-engineerable:** ${t.is_reverse_engineerable ? 'Yes' : 'No'}`,
            `**Species access:** ${t.required_species && t.required_species.length ? escapeMd(t.required_species.join(', ')) : 'All species'}`,
        ];
        if (t.icon) props.push(`**Icon:** ${code(t.icon)}`);
        if (t.name && t.name !== item.name && t.name !== t.id) props.push(`**Raw name in data:** ${escapeMd(t.name)}`);
        out.push(`## Properties\n\n${bullets(props)}`);

        // --- Description ---
        use('description');
        const desc = techData.getTechDescription(t);
        if (desc && desc.trim()) out.push(`## Description\n\n${paragraphs(desc)}`);

        // --- Prerequisites ---
        use('prerequisites');
        const pre = t.prerequisites || [];
        out.push(pre.length
            ? `## Prerequisites (${pre.length})\n\nAll of these must be researched first:\n\n${bullets(pre.map(techRef))}`
            : '## Prerequisites\n\nNone (starting technology or no tech requirement).');

        // --- Leads to (reverse prerequisites) ---
        const kids = (leadsTo.get(t.id) || []).slice().sort((a, b) => {
            const na = techName(techById.get(a)).toLowerCase(), nb = techName(techById.get(b)).toLowerCase();
            return na < nb ? -1 : na > nb ? 1 : (a < b ? -1 : a > b ? 1 : 0);
        });
        out.push(kids.length
            ? `## Leads to (${kids.length})\n\nTechnologies that list this one as a prerequisite:\n\n${bullets(kids.map(techRef))}`
            : '## Leads to\n\nNone (no other technology requires this one).');

        // --- Effects (grouped like the tooltip) ---
        // Identical effects (same text, key, value, source, type) that the data lists once per
        // component are shown as ONE line naming all components; a list of eight "+15% Speed"
        // lines reads as +120% for the technology, which it is not. Weight-block leftovers
        // (WEIGHT_BLOCK_KEYS) are left out.
        use('effects');
        const effects = (t.effects || []).filter(e => !WEIGHT_BLOCK_KEYS.has(e.key));
        if (effects.length) {
            const grouped = new Map(EFFECT_CATEGORY_ORDER.map(c => [c, new Map()]));
            for (const e of effects) {
                const text = escapeMd(techData.formatEffectDisplay(e) || e.display || e.key);
                const raw = [`${code(e.key)} = ${code(e.value)}`];
                if (e.source) raw.push(`source ${code(e.source)}`);
                const extraKeys = Object.keys(e).filter(k => !['type', 'key', 'value', 'display', 'component', 'source'].includes(k)).sort();
                for (const k of extraKeys) raw.push(`${escapeMd(k)}: ${escapeMd(JSON.stringify(e[k]))}`);
                if (e.type && e.type !== 'modifier') raw.push(`type ${code(e.type)}`);
                const head = `${text} (${raw.join('; ')}`;
                const cat = grouped.get(determineEffectCategory(e.key));
                if (!cat.has(head)) cat.set(head, { components: [], plain: 0 });
                const g = cat.get(head);
                if (!e.component) g.plain++;
                else if (!g.components.includes(e.component)) g.components.push(e.component);
            }
            const compRef = (id) => page.ref('ships', 'component', id);
            let lineCount = 0, viaComponent = false;
            const parts = [];
            for (const [cat, groups] of grouped) {
                const lines = [];
                for (const [head, g] of groups) {
                    // An effect without component (directly on the technology) stays its own line.
                    for (let i = 0; i < g.plain; i++) lines.push(`${head})`);
                    if (g.components.length) viaComponent = true;
                    if (g.components.length === 1) {
                        lines.push(`${head}; via component ${compRef(g.components[0])})`);
                    } else if (g.components.length > 1) {
                        const n = g.components.length;
                        lines.push(`${head}) - carried by each of these ${n} components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not ${n} times this value):\n`
                            + bullets(g.components.map(compRef), 1));
                    }
                }
                lineCount += lines.length;
                if (lines.length) parts.push(`### ${cat}\n\n${bullets(lines)}`);
            }
            const note = viaComponent
                ? 'Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.\n\n'
                : '';
            out.push(`## Effects (${lineCount})\n\n${note}${parts.join('\n\n')}`);
        } else {
            out.push('## Effects\n\nNone listed.');
        }

        // --- Unlocks (grouped by type, like formatUnlocksGrouped) ---
        use('unlock_details');
        const ud = t.unlock_details || {};
        const udHandled = new Set(['unlocks_by_type', 'faction_ships', 'description', 'description_parts', 'other']);
        const unlockParts = [];
        const byTech = itemMap[t.id] || {};
        const customKinds = [];   // prereqfor_desc block names found under "Other" (see PREREQFOR_DESC_KINDS)
        if (ud.unlocks_by_type && Object.keys(ud.unlocks_by_type).length) {
            for (const type of Object.keys(ud.unlocks_by_type).sort()) {
                let names = ud.unlocks_by_type[type] || [];
                if (type === 'Other') {
                    for (const n of names) if (PREREQFOR_DESC_KINDS.has(String(n).toLowerCase())) customKinds.push(String(n).toLowerCase());
                    names = names.filter(n => !PREREQFOR_DESC_KINDS.has(String(n).toLowerCase()));
                }
                if (!names.length) continue;
                const moduleKey = UNLOCK_TYPE_TO_MODULE[type];
                const candidates = (moduleKey && byTech[moduleKey]) || [];
                const target = ITEM_MAP_TARGET[moduleKey];
                const lines = names.map(displayName => {
                    if (target) {
                        for (const it of candidates) {
                            const itemName = it.nk || it.id;
                            if (displayName === itemName || displayName === it.id || displayName.toLowerCase() === itemName.toLowerCase()) {
                                return page.ref(target[0], target[1], it.id, displayName);
                            }
                        }
                    }
                    return escapeMd(displayName);
                });
                unlockParts.push(`### ${escapeMd(type)}\n\n${bullets(lines)}`);
            }
        } else if (ud.description) {
            unlockParts.push(paragraphs(ud.description));
        }
        if (Array.isArray(ud.description_parts) && ud.description_parts.length) {
            unlockParts.push(`### Unlock notes\n\n${bullets(ud.description_parts.map(s => escapeMd(s)))}`);
        }
        if (ud.faction_ships && Object.keys(ud.faction_ships).length) {
            const lines = Object.keys(ud.faction_ships).sort().map(f => `${escapeMd(f)}: ${escapeMd((ud.faction_ships[f] || []).join(', '))}`);
            unlockParts.push(`### Faction-specific ship variants\n\nWhen playing these factions, the ship types above appear under these names:\n\n${bullets(lines)}`);
        }
        for (const [k, mod] of [['technologies', ['tech', 'technology']], ['components', ['ships', 'component']], ['buildings', ['buildings', 'building']]]) {
            udHandled.add(k);
            const ids = Array.isArray(ud[k]) ? ud[k] : [];
            if (ids.length) unlockParts.push(`### ${escapeMd(k[0].toUpperCase() + k.slice(1))}\n\n${bullets(ids.map(id => page.ref(mod[0], mod[1], id)))}`);
        }
        if (customKinds.length) {
            const n = customKinds.length;
            const kinds = [...new Set(customKinds)].sort().map(k => code(k)).join(', ');
            let note = `The in-game tooltip of this technology has ${n === 1 ? 'a hand-written unlock entry' : `${n} hand-written unlock entries`} (game script \`prereqfor_desc\`, kind ${kinds}). ${n === 1 ? 'Its title and text are' : 'Their titles and texts are'} not part of the wiki data, so they cannot be shown here.`;
            if (requiredBy.has(t.id)) note += ' The wiki entries that require this technology are listed under "Required by other wiki entries" below.';
            if (!unlockParts.length) unlockParts.push('No unlocks are listed in the wiki data.');
            unlockParts.push(note);
        }
        out.push(unlockParts.length ? `## Unlocks\n\n${unlockParts.join('\n\n')}` : '## Unlocks\n\nNone.');
        const udRest = page.remainingFields(ud, udHandled, { prefix: 'Unlock details: ', level: 3 });
        if (udRest) out.push(udRest);

        // --- Required by: other wiki items that list this tech as a prerequisite ---
        const req = requiredBy.get(t.id) || [];
        if (req.length) {
            const byType = new Map();
            for (const r of req) {
                const k = `${r.m}|${r.t}`;
                if (!byType.has(k)) byType.set(k, []);
                byType.get(k).push(r);
            }
            const parts = [];
            for (const k of [...byType.keys()].sort()) {
                const list = byType.get(k).slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
                const tt = list[0].t;
                parts.push(`### ${escapeMd(TYPE_PLURAL[tt] || tt)} (${list.length})\n\n${bullets(list.map(r => page.ref(r.m, r.t, r.id)))}`);
            }
            out.push(`## Required by other wiki entries (${req.length})\n\nThese entries need this technology (they list it as a prerequisite):\n\n${parts.join('\n\n')}`);
        }

        // --- Faction availability ---
        use('faction_availability');
        const fa = t.faction_availability || {};
        if (Object.keys(fa).length) {
            const lines = Object.keys(fa).map(f => {
                const info = fa[f] || {};
                let l = `${escapeMd(f)}: ${info.available ? 'Available' : 'Unavailable'}`;
                if (info.condition) l += ` (condition: ${code(info.condition)})`;
                return l;
            });
            out.push(`## Faction availability\n\nThe data marks this technology for these factions:\n\n${bullets(lines)}`);
        }

        // --- Alternate names ---
        use('alternate_names');
        const alt = t.alternate_names || {};
        if (Object.keys(alt).length) {
            out.push(`## Alternate names\n\nFaction-specific names of this technology:\n\n${bullets(Object.keys(alt).map(f => `${escapeMd(f)}: ${escapeMd(alt[f])}`))}`);
        }

        // --- Anything else in the data ---
        const rest = page.remainingFields(t, handled);
        if (rest) out.push(rest);

        return out.join('\n\n');
    },
};
