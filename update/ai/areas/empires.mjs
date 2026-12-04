// Area module: pre-scripted empires (search_index m="empires", t="empire").
//
// Mirrors js/pages/empires.js: list card (quadrant badge, authority, government,
// ethics count) and the detail panel (description, Info stats with links to
// authority/government/origin, ethics, civics, Species and Ruler blocks via
// SharedRender.dualView -> Humanize.humanizeBlock). Galaxy-map facts are the
// textual ones only (which maps list the empire, start system, quadrant tag), from
// assets/galaxy_maps.json as shown in the map tooltip (js/pages/galaxy-map.js).
import {
    ui, loc, locMulti, kv, scalar, namedId, humanSection, descriptionSection, listSection,
    cmpStr, escapeMd, code, bullets,
    displayName, nameNote,
} from './_empire_shared.mjs';

// Same mapping as getQuadrant() in js/pages/empires.js; labels as the galaxy-map legend.
const QUADRANTS = [
    ['alpha', 'Alpha Quadrant'], ['beta', 'Beta Quadrant'], ['gamma', 'Gamma Quadrant'],
    ['delta', 'Delta Quadrant'], ['major', 'Major Powers'], ['alt', 'Alternate Timeline'],
];

function quadrantOf(e) {
    const f = e.source_file || '';
    for (const [k, label] of QUADRANTS) if (f.includes(k)) return label;
    return '';
}

const SPAWN_TEXT = {
    always: 'always (this empire is always placed in the galaxy when its map allows it)',
    yes: 'yes (may be placed in the galaxy as an AI empire)',
    no: 'no (not placed as an AI empire; only appears when chosen)',
};

/**
 * A name field that is either a localisation key or a literal name: the game shows the
 * key's text, and a value without text as it is ("Artem Jenox"). A key-like value without
 * text (underscores, no spaces) is shown in code.
 */
function textOrLiteral(ctx, v) {
    const t = loc(ctx, v);
    if (t) return escapeMd(t);
    const s = String(v);
    return /^[A-Za-z0-9_.]+$/.test(s) && s.includes('_') ? `${code(s)} (localisation key without text)` : escapeMd(s);
}

let speciesById = null;
let mapsByEmpire = null;   // empire id -> [{ map, entry }]
let traitIds = null;

export default {
    area: 'empires',
    title: 'Empires',
    typeLabel: 'Empire (pre-scripted)',
    description: 'All pre-scripted empires (playable nations) of Star Trek: New Horizons: species, ethics, authority, government, civics, origin, homeworld, ruler and galaxy-map start systems.',
    indexNote: 'Grouped by quadrant (from the empire definition file, as the quadrant filter on the wiki page); sorted by name. Each line: name, ID, authority / government, number of ethics, spawn setting.',
    covers: [['empires', 'empire']],
    // As empires.html: "empires" + "traits", then the full English localisation (runtime).
    locModules: ['empires', 'traits'],

    async load(ctx) {
        const empires = ctx.readJson('assets/empires.json');
        speciesById = new Map(ctx.readJson('assets/species.json').map(s => [s.id, s]));
        traitIds = new Set(ctx.readJson('assets/traits.json').map(t => t.id));
        mapsByEmpire = new Map();
        for (const map of (ctx.readJson('assets/galaxy_maps.json').maps || [])) {
            for (const entry of map.empires || []) {
                if (!mapsByEmpire.has(entry.id)) mapsByEmpire.set(entry.id, []);
                mapsByEmpire.get(entry.id).push({ map, entry });
            }
        }
        return empires.map(e => {
            const { name, rawName } = displayName(ctx, ctx.I18n.t(e.name_key), e.id);
            const auth = loc(ctx, e.authority) || e.authority;
            const gov = loc(ctx, e.government) || e.government;
            const bits = [];
            if (auth || gov) bits.push([auth, gov].filter(Boolean).join(' / '));
            if (e.ethics && e.ethics.length) bits.push(`${e.ethics.length} ${ui(ctx, 'ui.card.ethics')}`);
            if (e.spawn_enabled) bits.push(`spawn: ${e.spawn_enabled}`);
            return {
                m: 'empires', t: 'empire', id: e.id,
                name,
                rawName,
                group: [quadrantOf(e) || 'Other'],
                sortKey: [name, e.id],
                summary: bits.join(', '),
                humanUrl: `empires.html?tab=empires&select=${encodeURIComponent(e.id)}`,
                data: e,
            };
        });
    },

    render(item, page) {
        const e = item.data;
        const ctx = page.ctx;
        const out = [nameNote(item)];
        const handled = new Set(['id', 'name_key', 'source_file']);
        const use = (...k) => k.forEach(x => handled.add(x));
        // Traits outside traits.json (leader traits such as leader_trait_principled): localised name + id.
        const traitRef = (id) => (traitIds.has(id) ? page.ref('empires', 'trait', id) : namedId(ctx, id));

        // --- Overview (detail meta + list card) ---
        use('adjective', 'icon', 'flag', 'spawn_enabled');
        const ov = [];
        const q = quadrantOf(e);
        ov.push(kv('Quadrant', q ? escapeMd(q) : 'none (not in a quadrant file)'));
        if (e.adjective) ov.push(kv('Adjective', loc(ctx, e.adjective) ? escapeMd(loc(ctx, e.adjective)) : code(e.adjective)));
        if (e.spawn_enabled !== undefined) {
            const raw = String(e.spawn_enabled);
            ov.push(kv('Spawn enabled', raw ? `${escapeMd(SPAWN_TEXT[raw] || raw)} (raw value ${code(raw)})` : 'not set in the data'));
        }
        if (e.flag) ov.push(kv('Flag name', code(e.flag)));
        if (e.icon) ov.push(kv('Flag icon', code(e.icon)));
        ov.push(kv(ui(ctx, 'ui.meta.file'), code(e.source_file || '')));
        out.push(`## Overview\n\n${bullets(ov)}`);

        // --- Description (name_key + "_desc", as the detail panel bio) ---
        out.push(descriptionSection(ctx, ui(ctx, 'ui.detail.description'), locMulti(ctx, e.name_key + '_desc')));

        // --- Info (authority, government, origin, ship prefix, culture, homeworld, class, system) ---
        use('authority', 'government', 'origin', 'ship_prefix', 'graphical_culture', 'planet_name', 'planet_class', 'system_name');
        const info = [];
        if (e.authority) info.push(kv(ui(ctx, 'ui.meta.authority'), page.ref('governments', 'authority', e.authority, loc(ctx, e.authority) || undefined)));
        if (e.government) info.push(kv(ui(ctx, 'ui.meta.government'), page.ref('governments', 'government', e.government, loc(ctx, e.government) || undefined)));
        if (e.origin) info.push(kv(ui(ctx, 'ui.meta.origin'), page.ref('governments', 'civic', e.origin, loc(ctx, e.origin) || undefined)));
        if (e.ship_prefix) info.push(kv(ui(ctx, 'ui.meta.ship_prefix'), scalar(e.ship_prefix)));
        if (e.graphical_culture) info.push(kv(ui(ctx, 'ui.meta.culture'), code(e.graphical_culture)));
        if (e.planet_name) info.push(kv(ui(ctx, 'ui.meta.homeworld'), scalar(e.planet_name)));
        if (e.planet_class) info.push(kv(ui(ctx, 'ui.meta.planet_class'), namedId(ctx, e.planet_class)));
        if (e.system_name) info.push(kv(ui(ctx, 'ui.meta.system'), scalar(e.system_name)));
        if (info.length) out.push(`## ${escapeMd(ui(ctx, 'ui.detail.info'))}\n\n${bullets(info)}`);

        // --- Ethics ---
        use('ethics');
        out.push(listSection(ui(ctx, 'ui.detail.ethics'), (e.ethics || []).map(x => namedId(ctx, x))));

        // --- Civics ---
        use('civics');
        out.push(listSection(ui(ctx, 'ui.detail.civics'), (e.civics || []).map(c => page.ref('governments', 'civic', c, loc(ctx, c) || undefined))));

        // --- Species (dualView block + resolved names and linked traits) ---
        use('species');
        const sp = e.species;
        if (sp && typeof sp === 'object') {
            const parts = [];
            const human = page.humanize(sp, ui(ctx, 'ui.detail.species'));
            if (human) parts.push(human);
            const res = [];
            if (sp.name) res.push(kv('Species name', textOrLiteral(ctx, sp.name)));
            if (sp.plural) res.push(kv('Plural', textOrLiteral(ctx, sp.plural)));
            if (sp.class) {
                const cls = speciesById.get(sp.class);
                let l = namedId(ctx, sp.class);
                if (cls) {
                    const extra = [];
                    if (cls.archetype) extra.push(`archetype ${code(cls.archetype)}`);
                    if (cls.graphical_culture) extra.push(`graphical culture ${code(cls.graphical_culture)}`);
                    if (cls.source_file) extra.push(`defined in ${code(cls.source_file)}`);
                    if (extra.length) l += ` - ${extra.join(', ')}`;
                }
                res.push(kv('Species class', l));
            }
            if (sp.portrait) res.push(kv('Portrait', code(sp.portrait)));
            if (sp.name_list) res.push(kv('Name list', code(sp.name_list)));
            if (res.length) parts.push(`Resolved:\n\n${bullets(res)}`);
            if (Array.isArray(sp.traits) && sp.traits.length) parts.push(`### Species traits (${sp.traits.length})\n\n${bullets(sp.traits.map(traitRef))}`);
            const spRest = page.remainingFields(sp, ['class', 'portrait', 'name', 'plural', 'adjective', 'name_list', 'traits'], { title: 'Other species data', level: 3 });
            if (spRest) parts.push(spRest);
            out.push(`## ${escapeMd(ui(ctx, 'ui.detail.species'))}\n\n${parts.join('\n\n')}`);
        }

        // --- Ruler ---
        use('ruler');
        const r = e.ruler;
        if (r && typeof r === 'object') {
            const parts = [];
            const human = page.humanize(r, ui(ctx, 'ui.detail.ruler'));
            if (human) parts.push(human);
            const res = [];
            if (r.name) res.push(kv('Ruler name', textOrLiteral(ctx, r.name)));
            if (r.trait) res.push(kv('Ruler trait', traitRef(r.trait)));
            for (const k of ['ruler_title', 'ruler_title_female', 'heir_title']) {
                if (r[k]) res.push(kv(k.replace(/_/g, ' ').replace(/^./, c => c.toUpperCase()), namedId(ctx, r[k])));
            }
            if (res.length) parts.push(`Resolved:\n\n${bullets(res)}`);
            out.push(`## ${escapeMd(ui(ctx, 'ui.detail.ruler'))}\n\n${parts.join('\n\n')}`);
        }

        // --- Galaxy maps (textual facts from assets/galaxy_maps.json) ---
        const onMaps = mapsByEmpire.get(e.id) || [];
        const ownMaps = onMaps.length ? onMaps : (mapsByEmpire.get(e.id.replace(/_B$/, '')) || []);
        if (ownMaps.length) {
            const viaBase = !onMaps.length;
            const lines = ownMaps.map(({ map, entry }) => {
                const bits = [];
                if (entry.system_name) bits.push(`start system ${escapeMd(entry.system_name)}`);
                if (entry.quadrant) bits.push(`map group ${escapeMd(entry.quadrant)}`);
                if (entry.initializer) bits.push(`system initializer ${code(entry.initializer)}`);
                return `${escapeMd(map.label || map.id)} (${code(map.id)}): ${bits.join(', ') || 'listed'}`;
            });
            const intro = viaBase
                ? `This empire is a variant of ${page.ref('empires', 'empire', e.id.replace(/_B$/, ''))} and shares its position; the galaxy-map data lists the base empire on these maps:`
                : 'Galaxy maps whose data list this empire (the interactive map may hide entries outside the quadrants it shows):';
            out.push(listSection('Galaxy maps', lines, intro));
        } else {
            out.push('## Galaxy maps\n\nNot listed in the galaxy-map data.');
        }

        // --- Anything else ---
        const rest = page.remainingFields(e, handled);
        if (rest) out.push(rest);
        return out.filter(Boolean).join('\n\n');
    },
};
