// Area module: ship types (search_index m="ships", t="ship").
//
// Mirrors the "Ship Types" tab of ships.html (js/pages/ships.js): list row (class
// label, "3D · N Factions" badge, "Tech: N") and detail panel (ID, class, file,
// description, stats, prerequisites, resources, modifiers, section slots, 3D model
// factions). Names and labels resolve exactly like the page (I18n.t on name_key,
// then id; I18n.ui for labels); resources/modifiers go through Humanize.humanizeBlock
// like SharedRender.dualView's readable view. Everything else in the data follows.
import { escapeMd, paragraphs, code, bullets } from '../lib/markdown.mjs';

// Copy of getClassLabel() in js/pages/ships.js (local function there). Keep in sync.
const CLASS_LABEL_KEYS = {
    shipclass_military: 'ui.ship_class.military',
    shipclass_starbase: 'ui.ship_class.starbase',
    shipclass_science_ship: 'ui.ship_class.science',
    shipclass_colonizer: 'ui.ship_class.colonizer',
    shipclass_constructor: 'ui.ship_class.constructor',
    shipclass_transport: 'ui.ship_class.transport',
    shipclass_mining_station: 'ui.ship_class.mining_station',
    shipclass_research_station: 'ui.ship_class.research_station',
    shipclass_observation_station: 'ui.ship_class.observation_station',
    shipclass_military_station: 'ui.ship_class.military_station',
};

// Hull fields without a place in the detail panel; rendered as plain property lines.
const HULL_FIELDS = [
    ['formation_priority', 'Formation priority'],
    ['acceleration', 'Acceleration'],
    ['rotation_speed', 'Rotation speed'],
    ['collision_radius', 'Collision radius'],
    ['size_multiplier', 'Size multiplier'],
    ['fleet_slot_size', 'Fleet slot size'],
    ['combat_disengage_chance', 'Combat disengage chance'],
    ['is_space_station', 'Is space station'],
    ['is_civilian', 'Is civilian'],
    ['is_designable', 'Is designable'],
    ['can_have_federation_design', 'Can have federation design'],
    ['enable_default_design', 'Default design enabled'],
    ['icon_frame', 'Icon frame'],
];

let I18n = null;
let modelsMap = null;   // assets/ship_models_map.json: ship id -> faction -> model info

function classLabel(cls) {
    return CLASS_LABEL_KEYS[cls] ? I18n.ui(CLASS_LABEL_KEYS[cls]) : cls;
}

/** Display name exactly as js/pages/ships.js resolves it for ships. */
function shipName(s) {
    let resolved = I18n.t(s.name_key);
    if (resolved === s.name_key) resolved = I18n.t(s.id);
    return (resolved !== s.id && resolved !== s.name_key) ? resolved : s.id;
}

function scalar(v) {
    if (typeof v === 'boolean') return v ? 'Yes' : 'No';
    return String(v);
}

const techRef = (page, id) => page.ref('tech', 'technology', id);

export default {
    area: 'ships',
    title: 'Ship types',
    typeLabel: 'Ship type',
    description: 'All ship types (hulls, starbases, stations, civilian and event ships): class, stats, build cost and upkeep, prerequisites, modifiers, section slots and the factions with a 3D model.',
    indexNote: 'Grouped by ship class; within a class sorted by name. Each line: name, ID, class, 3D model badge (number of factions with a model), number of tech prerequisites.',
    covers: [['ships', 'ship']],
    // As ships.html: 'ships', then the full English localisation (runtime).
    locModules: ['ships'],

    async load(ctx) {
        I18n = ctx.I18n;
        modelsMap = ctx.readJson('assets/ship_models_map.json') || {};
        const ships = ctx.readJson('assets/ships.json').items;
        return ships.map(s => {
            const name = shipName(s);
            const summary = [classLabel(s.class)];
            if (s.has_model) summary.push(`3D | ${(s.model_factions || []).length} Factions`);
            if (s.prerequisites && s.prerequisites.length) summary.push(`${I18n.ui('ui.card.tech')}: ${s.prerequisites.length}`);
            return {
                m: 'ships', t: 'ship', id: s.id,
                name,
                group: [classLabel(s.class) || 'No class'],
                sortKey: [name, s.id],
                summary: summary.join(', '),
                humanUrl: `ships.html?tab=ships&select=${encodeURIComponent(s.id)}`,
                data: s,
            };
        });
    },

    render(item, page) {
        const s = item.data;
        const ui = (k) => I18n.ui(k);
        const out = [];
        const handled = new Set(['id', 'name_key']);
        const use = (...keys) => keys.forEach(k => handled.add(k));

        // --- Properties (detail-meta row + hull data) ---
        use('class', 'source_file', 'graphical_culture', ...HULL_FIELDS.map(f => f[0]));
        const props = [`**${ui('ui.meta.class')}:** ${escapeMd(classLabel(s.class))} (${code(s.class)})`];
        if (s.name_key && s.name_key !== s.id) props.push(`**Name key:** ${code(s.name_key)}`);
        for (const [k, label] of HULL_FIELDS) {
            if (s[k] === null || s[k] === undefined) continue;
            props.push(`**${label}:** ${escapeMd(scalar(s[k]))}`);
        }
        const gc = Array.isArray(s.graphical_culture) ? s.graphical_culture : [];
        props.push(gc.length
            ? `**Graphical cultures (${gc.length}):** ${gc.map(code).join(', ')}`
            : '**Graphical cultures:** none listed in the data');
        props.push(`**${ui('ui.meta.file')}:** ${code(s.source_file)}`);
        out.push(`## Properties\n\n${bullets(props)}`);

        // --- Description (id + _DESC, as on the page) ---
        const descKey = (s.component_set || s.id) + '_DESC';
        const desc = I18n.t(descKey);
        if (desc && desc !== descKey) out.push(`## ${ui('ui.detail.description')}\n\n${paragraphs(I18n.tMultiline(descKey) || desc)}`);

        // --- Stats (same fields and truthiness as the page) ---
        use('max_hitpoints', 'max_speed', 'base_buildtime');
        const stats = [];
        if (s.max_hitpoints) stats.push(`**${ui('ui.meta.hp')}:** ${escapeMd(s.max_hitpoints)}`);
        if (s.max_speed) stats.push(`**${ui('ui.meta.speed')}:** ${escapeMd(s.max_speed)}`);
        if (s.base_buildtime) stats.push(`**${ui('ui.meta.build_time')}:** ${escapeMd(s.base_buildtime)} days`);
        out.push(stats.length ? `## ${ui('ui.detail.stats')}\n\n${bullets(stats)}` : `## ${ui('ui.detail.stats')}\n\nNo hit points, speed or build time set in the data.`);

        // --- Prerequisites ---
        use('prerequisites');
        const pre = s.prerequisites || [];
        out.push(pre.length
            ? `## ${ui('ui.detail.prerequisites')} (${pre.length})\n\nTechnologies required to build this ship type:\n\n${bullets(pre.map(id => techRef(page, id)))}`
            : `## ${ui('ui.detail.prerequisites')}\n\nNone (no technology required).`);

        // --- Resources (cost, upkeep, ...) ---
        use('resources');
        if (s.resources) {
            const r = page.humanize(s.resources, ui('ui.detail.resources'));
            if (r) out.push(`## ${ui('ui.detail.resources')}\n\n${r}`);
        }

        // --- Modifiers ---
        use('modifier');
        if (s.modifier) {
            const r = page.humanize(s.modifier, ui('ui.detail.modifiers'));
            if (r) out.push(`## ${ui('ui.detail.modifiers')}\n\n${r}`);
        }

        // --- Section slots ---
        use('section_slots');
        const slots = s.section_slots || [];
        if (slots.length) {
            out.push(`## ${ui('ui.detail.section_slots')} (${slots.length})\n\nSlots where ship sections are attached (slot name, model locator):\n\n${bullets(slots.map(sl => `${escapeMd(sl.name)}${sl.locator ? ` (locator ${code(sl.locator)})` : ''}`))}`);
        }

        // --- 3D model (faction list of the viewer selector + vanilla badge) ---
        use('has_model', 'model_factions', 'default_model', 'model_source', 'attachment_count');
        const mf = s.model_factions || [];
        if (s.has_model && mf.length) {
            const lines = [];
            if (s.model_source === 'vanilla') lines.push('Vanilla: this model comes from vanilla Stellaris, not the STNH mod.');
            const perFaction = modelsMap[s.id] || {};
            lines.push(`Factions with a 3D model (${mf.length}): ${mf.map(f => {
                const src = perFaction[f] && perFaction[f].source;
                return src ? `${code(f)} (${escapeMd(src)})` : code(f);
            }).join(', ')}`);
            if (s.default_model) lines.push(`Default model: ${code(s.default_model)}`);
            if (s.attachment_count) lines.push(`Attachments: ${escapeMd(s.attachment_count)}`);
            out.push(`## ${ui('ui.detail.3d_model')}\n\nThe interactive page has a 3D viewer for this ship type.\n\n${bullets(lines)}`);
        } else {
            out.push(`## ${ui('ui.detail.3d_model')}\n\nNo 3D model in the wiki for this ship type.`);
        }

        // --- Anything else in the data ---
        const rest = page.remainingFields(s, handled);
        if (rest) out.push(rest);

        return out.join('\n\n');
    },
};
