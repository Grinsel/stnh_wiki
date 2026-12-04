// Area module: ship components (search_index m="ships", t="component").
//
// Mirrors the "Components" tab of ships.html (js/pages/ships.js): list row (type
// label, size label, "Tech: N") and detail panel (ID, type, size, file, description,
// stats, prerequisites, resources, modifiers, tags). Names, descriptions and labels
// resolve exactly like the page (I18n.t on name_key, then id; description key
// component_set + "_DESC" before id + "_DESC"; I18n.ui for labels); resources and
// modifiers go through Humanize.humanizeBlock like SharedRender.dualView. Added from
// the same data: the component's own description where the page shows the set's,
// further weapon values, upgrade path and component-set members.
import { escapeMd, paragraphs, code, bullets, compareKeys } from '../lib/markdown.mjs';

// Copies of getComptypeLabel()/getSizeLabel() in js/pages/ships.js (local functions there).
const TYPE_LABEL_KEYS = {
    weapon: 'ui.comp_type.weapon',
    utility: 'ui.comp_type.utility',
    strike_craft: 'ui.comp_type.strike_craft',
};
const SIZE_LABEL_KEYS = {
    small: 'ui.comp_size.small',
    medium: 'ui.comp_size.medium',
    large: 'ui.comp_size.large',
    extra_large: 'ui.comp_size.extra_large',
    titanic: 'ui.comp_size.titanic',
    torpedo: 'ui.comp_size.torpedo',
    point_defence: 'ui.comp_size.point_defence',
    aux: 'ui.comp_size.aux',
    planet_killer: 'ui.comp_size.planet_killer',
};

// Index layout: a (type, size) group with more than SPLIT_GROUP_MIN entries is split by
// component set; sets with at least SET_GROUP_MIN entries in it get their own sub-group.
// Only "Utility / Small" (4,676 entries, mostly the STNH required_* sets) is affected.
const SPLIT_GROUP_MIN = 500;
const SET_GROUP_MIN = 80;
// Component sets with at most this many members are listed on each member's page.
const SET_LIST_MAX = 30;

// Combat values the detail panel does not show (labels for the extra list).
const EXTRA_COMBAT_FIELDS = [
    ['cooldown', 'Cooldown'],
    ['windup', 'Windup'],
    ['hull_damage', 'Hull damage'],
    ['armor_damage', 'Armor damage'],
    ['shield_damage', 'Shield damage'],
    ['armor_penetration', 'Armor penetration'],
    ['shield_penetration', 'Shield penetration'],
];

let I18n = null;
let byId = null;          // id -> raw component
let upgradedFrom = null;  // id -> [ids whose upgrades_to is id]
let setMembers = null;    // component_set -> [ids]

const typeLabel = (t) => (TYPE_LABEL_KEYS[t] ? I18n.ui(TYPE_LABEL_KEYS[t]) : t);
const sizeLabel = (s) => (SIZE_LABEL_KEYS[s] ? I18n.ui(SIZE_LABEL_KEYS[s]) : s);

/** Display name exactly as js/pages/ships.js resolves it for components. */
function componentName(c) {
    let resolved = I18n.t(c.name_key);
    if (!resolved || resolved === c.name_key) resolved = I18n.t(c.id);
    return resolved || c.id;
}

function scalarText(v) {
    if (v === null || v === undefined) return '';
    if (typeof v === 'boolean') return v ? 'Yes' : 'No';
    if (Array.isArray(v)) return v.map(x => (x && typeof x === 'object' ? Object.entries(x).map(([k, y]) => `${k} ${y}`).join(', ') : String(x))).join(', ');
    if (typeof v === 'object') return Object.entries(v).map(([k, y]) => `${k} ${y}`).join(', ');
    return String(v);
}

const techRef = (page, id) => page.ref('tech', 'technology', id);

const compRef = (page, id) => page.ref('ships', 'component', id);

function sortIdsByName(page, ids) {
    return ids.slice().sort((a, b) => compareKeys([page.nameOf('ships', 'component', a), a], [page.nameOf('ships', 'component', b), b]));
}

export default {
    area: 'components',
    title: 'Ship components',
    typeLabel: 'Ship component',
    description: 'All ship components (weapons, utilities, strike craft, and the STNH required crew/computer/warp/hull/defense/thruster sets): stats, cost and upkeep, power, prerequisites, modifiers and upgrade path.',
    indexNote: 'Grouped by component type and size (the large Utility / Small group further by component set); within a group sorted by name. Each line: name, ID, type, size, number of tech prerequisites.',
    covers: [['ships', 'component']],
    // As ships.html: 'ships', then the full English localisation (runtime).
    locModules: ['ships'],

    async load(ctx) {
        I18n = ctx.I18n;
        const comps = ctx.readJson('assets/components.json');
        byId = new Map(comps.map(c => [c.id, c]));
        upgradedFrom = new Map();
        setMembers = new Map();
        const groupCount = new Map();
        const setInGroup = new Map();
        for (const c of comps) {
            if (c.upgrades_to) {
                if (!upgradedFrom.has(c.upgrades_to)) upgradedFrom.set(c.upgrades_to, []);
                upgradedFrom.get(c.upgrades_to).push(c.id);
            }
            if (c.component_set) {
                if (!setMembers.has(c.component_set)) setMembers.set(c.component_set, []);
                setMembers.get(c.component_set).push(c.id);
            }
            const gk = `${c.type}|${(c.size || '').toLowerCase()}`;
            groupCount.set(gk, (groupCount.get(gk) || 0) + 1);
            const sk = `${gk}|${c.component_set || ''}`;
            setInGroup.set(sk, (setInGroup.get(sk) || 0) + 1);
        }

        return comps.map(c => {
            const name = componentName(c);
            const size = (c.size || '').toLowerCase();
            const gk = `${c.type}|${size}`;
            const group = [typeLabel(c.type) || 'No type', sizeLabel(size) || 'No size'];
            if (groupCount.get(gk) > SPLIT_GROUP_MIN) {
                const big = c.component_set && setInGroup.get(`${gk}|${c.component_set}`) >= SET_GROUP_MIN;
                group.push(big ? `Component set ${c.component_set}` : 'Other component sets');
            }
            const summary = [typeLabel(c.type), sizeLabel(size)].filter(Boolean);
            if (c.prerequisites && c.prerequisites.length) summary.push(`${I18n.ui('ui.card.tech')}: ${c.prerequisites.length}`);
            return {
                m: 'ships', t: 'component', id: c.id,
                name,
                group,
                sortKey: [name, c.id],
                summary: summary.join(', '),
                humanUrl: `ships.html?tab=components&select=${encodeURIComponent(c.id)}`,
                data: c,
            };
        });
    },

    render(item, page) {
        const c = item.data;
        const ui = (k) => I18n.ui(k);
        const out = [];
        const handled = new Set(['id', 'name_key']);
        const use = (...keys) => keys.forEach(k => handled.add(k));
        const size = (c.size || '').toLowerCase();

        // --- Properties (detail-meta row + remaining scalar data) ---
        use('type', 'size', 'component_set', 'source_file', 'icon', 'icon_frame', 'hidden', 'key');
        const props = [
            `**${ui('ui.meta.type')}:** ${escapeMd(typeLabel(c.type))} (${code(c.type)})`,
            `**${ui('ui.meta.size')}:** ${escapeMd(sizeLabel(size))} (${code(c.size)})`,
        ];
        if (c.component_set) props.push(`**Component set:** ${code(c.component_set)}`);
        if (c.key && c.key !== c.id) props.push(`**Key:** ${code(c.key)}`);
        if (c.name_key && c.name_key !== c.id) props.push(`**Name key:** ${code(c.name_key)}`);
        props.push(`**Hidden flag in the data:** ${c.hidden ? 'Yes' : 'No'}`);
        if (c.icon) props.push(`**Icon:** ${code(c.icon)}${c.icon_frame !== null && c.icon_frame !== undefined ? ` (frame ${escapeMd(c.icon_frame)})` : ''}`);
        props.push(`**${ui('ui.meta.file')}:** ${code(c.source_file)}`);
        out.push(`## Properties\n\n${bullets(props)}`);

        // --- Description: the page shows only (component_set || id) + "_DESC" (no fallback).
        // Same text as I18n.t, but with the line breaks kept (I18n.tMultiline).
        const shownKey = (c.component_set || c.id) + '_DESC';
        const shown = I18n.t(shownKey);
        const hasShown = shown && shown !== shownKey;
        if (hasShown) out.push(`## ${ui('ui.detail.description')}\n\n${paragraphs(I18n.tMultiline(shownKey) || shown)}`);
        // The component's own id + "_DESC" text, when the page shows the set's text instead (or none).
        const ownKey = c.id + '_DESC';
        const own = I18n.t(ownKey);
        if (own && own !== ownKey && own !== shown) {
            const note = hasShown ? 'The interactive page shows the component set\'s text above; this component\'s own text is:\n\n' : '';
            out.push(`## Component description\n\n${note}${paragraphs(I18n.tMultiline(ownKey) || own)}`);
        }

        // --- Stats (same fields and truthiness as the page) ---
        use('power', 'damage', 'range', 'accuracy', 'tracking');
        const stats = [];
        if (c.power) stats.push(`**${ui('ui.meta.power')}:** ${escapeMd(c.power)}`);
        if (c.damage) stats.push(`**${ui('ui.meta.damage')}:** ${escapeMd(`${c.damage.min}-${c.damage.max}`)}`);
        if (c.range) stats.push(`**${ui('ui.meta.range')}:** ${escapeMd(c.range)}`);
        if (c.accuracy) stats.push(`**${ui('ui.meta.accuracy')}:** ${escapeMd(c.accuracy)}`);
        if (c.tracking) stats.push(`**${ui('ui.meta.tracking')}:** ${escapeMd(c.tracking)}`);
        // Values the page hides (zero, or not part of the panel) but the data has.
        const extra = [];
        for (const [k, label] of [['power', ui('ui.meta.power')], ['range', ui('ui.meta.range')], ['accuracy', ui('ui.meta.accuracy')], ['tracking', ui('ui.meta.tracking')]]) {
            if (c[k] === 0) extra.push(`**${label}:** 0`);
        }
        for (const [k, label] of EXTRA_COMBAT_FIELDS) {
            use(k);
            if (c[k] === null || c[k] === undefined) continue;
            extra.push(`**${label}:** ${escapeMd(scalarText(c[k]))}`);
        }
        if (stats.length || extra.length) {
            const parts = [];
            if (stats.length) parts.push(bullets(stats));
            if (extra.length) parts.push(`Further values in the data:\n\n${bullets(extra)}`);
            out.push(`## ${ui('ui.detail.stats')}\n\n${c.power ? 'Power: negative values consume ship power, positive values provide it.\n\n' : ''}${parts.join('\n\n')}`);
        }

        // --- Prerequisites ---
        use('prerequisites');
        const pre = c.prerequisites || [];
        out.push(pre.length
            ? `## ${ui('ui.detail.prerequisites')} (${pre.length})\n\nTechnologies required to use this component:\n\n${bullets(pre.map(id => techRef(page, id)))}`
            : `## ${ui('ui.detail.prerequisites')}\n\nNone (no technology required).`);

        // --- Resources ---
        use('resources');
        if (c.resources) {
            const r = page.humanize(c.resources, ui('ui.detail.resources'));
            if (r) out.push(`## ${ui('ui.detail.resources')}\n\n${r}`);
        }

        // --- Modifiers ---
        use('modifier');
        if (c.modifier) {
            const r = page.humanize(c.modifier, ui('ui.detail.modifiers'));
            if (r) out.push(`## ${ui('ui.detail.modifiers')}\n\n${r}`);
        }

        // --- Tags ---
        use('tags');
        if (c.tags && c.tags.length) out.push(`## ${ui('ui.detail.tags')}\n\n${bullets(c.tags.map(code))}`);

        // --- Upgrade path (upgrades_to chain + reverse) ---
        use('upgrades_to');
        const up = [];
        if (c.upgrades_to) up.push(`**Upgrades to:** ${compRef(page, c.upgrades_to)}`);
        const from = upgradedFrom.get(c.id) || [];
        if (from.length) up.push(`**Upgraded from:** ${sortIdsByName(page, from).map(id => compRef(page, id)).join(', ')}`);
        if (c.upgrades_to) {
            const chain = [c.id];
            const seen = new Set(chain);
            let next = c.upgrades_to;
            while (next && !seen.has(next) && chain.length < 50) {
                chain.push(next);
                seen.add(next);
                next = byId.has(next) ? byId.get(next).upgrades_to : '';
            }
            if (chain.length > 2) up.push(`**Upgrade path from here:** ${chain.map(id => (id === c.id ? escapeMd(item.name) : compRef(page, id))).join(' -> ')}`);
        }
        if (up.length) out.push(`## Upgrade path\n\n${bullets(up)}`);

        // --- Component set members ---
        if (c.component_set) {
            const members = (setMembers.get(c.component_set) || []).filter(id => id !== c.id);
            if (members.length && members.length <= SET_LIST_MAX) {
                out.push(`## Same component set (${members.length})\n\nOther components in set ${code(c.component_set)}:\n\n${bullets(sortIdsByName(page, members).map(id => {
                    const m = byId.get(id);
                    return `${compRef(page, id)} - ${escapeMd(sizeLabel((m.size || '').toLowerCase()))}`;
                }))}`);
            } else if (members.length) {
                out.push(`## Same component set\n\n${members.length} other components belong to set ${code(c.component_set)} (too many to list here).`);
            }
        }

        // --- Anything else in the data ---
        const rest = page.remainingFields(c, handled);
        if (rest) out.push(rest);

        return out.join('\n\n');
    },
};
