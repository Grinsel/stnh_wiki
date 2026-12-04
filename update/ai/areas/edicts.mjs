// Area module: edicts (search_index m="governments", t="edict").
//
// Mirrors governments.html, tab "Edicts" (js/pages/governments.js): list row
// (name, id, "Ambition" badge), detail panel (duration, ambition badge, file,
// description, prerequisites = tech links, resources = cost/upkeep,
// modifiers, potential). Fields the page does not show (allow, AI weight) are
// rendered with readable labels.
import {
    loadGovernance, baseSpec, descriptionSection, blockSection, techSection, crossRefSections,
    propsSection, join, escapeMd, code, yesNo,
} from './_governance_shared.mjs';

/**
 * Resources block as on the page, plus the raw key/value pairs: humanize renders
 * an upkeep multiplier directly after the amount ("+30 UnityMultiplier: ..."),
 * which is hard to read without the raw values.
 */
function resourcesSection(page, res) {
    const s = blockSection(page, 'Resources', res, 'Resources', 'Cost and upkeep while active:');
    if (!s || !res || typeof res !== 'object' || Array.isArray(res)) return s;
    const raw = [];
    for (const k of Object.keys(res)) {
        const v = res[k];
        if (v && typeof v === 'object' && !Array.isArray(v)) {
            raw.push(`${escapeMd(k)}: ${Object.keys(v).map(kk => code(`${kk} = ${JSON.stringify(v[kk])}`)).join(', ')}`);
        } else {
            raw.push(`${escapeMd(k)}: ${code(JSON.stringify(v))}`);
        }
    }
    return `${s}

Raw resource data: ${raw.join('; ')}.`;
}

function durationText(len) {
    if (typeof len !== 'number') return String(len);
    return len > 0 ? `${len} days` : `${len}`;
}

export default {
    area: 'edicts',
    title: 'Edicts',
    typeLabel: 'Edict',
    description: 'Edicts and ambitions an empire can enact: duration, upkeep, effects, required technologies and conditions.',
    indexNote: 'Grouped into ambitions and edicts; sorted by name. Each line: name, ID, duration, required technologies count.',
    covers: [['governments', 'edict']],
    locModules: ['governments'],

    async load(ctx) {
        const st = loadGovernance(ctx);
        return st.raw.edict.map(x => {
            const spec = baseSpec('edict', x);
            if (x.is_ambition) spec.typeLabel = 'Ambition (edict)';
            spec.group = [x.is_ambition ? 'Ambitions' : 'Regular edicts'];
            const parts = [];
            if (x.length) parts.push(`duration ${durationText(x.length)}`);
            if (x.prerequisites && x.prerequisites.length) parts.push(`${x.prerequisites.length} tech prerequisite${x.prerequisites.length === 1 ? '' : 's'}`);
            spec.summary = parts.join(', ');
            return spec;
        });
    },

    render(item, page) {
        const x = item.data;
        const ctx = page.ctx;
        const handled = new Set(['id', 'name_key', 'icon', 'source_file', 'length', 'is_ambition', 'prerequisites',
            'resources', 'modifier', 'potential', 'allow', 'ai_weight']);
        const props = [];
        // The page shows "Duration" only when length is non-zero (truthy).
        props.push(`**Duration:** ${x.length ? escapeMd(durationText(x.length)) : `not shown on the interactive page (length ${escapeMd(x.length)})`}`);
        props.push(`**Ambition:** ${yesNo(x.is_ambition)}`);
        props.push(`**File:** ${code(x.source_file)}`);
        if (x.icon) props.push(`**Icon:** ${code(x.icon)}`);
        if (x.name_key && x.name_key !== x.id) props.push(`**Name key:** ${code(x.name_key)}`);
        return join([
            propsSection(props),
            descriptionSection(ctx, x),
            techSection(page, 'Prerequisites', x.prerequisites, 'Technologies that must be researched before this edict is available:'),
            resourcesSection(page, x.resources),
            blockSection(page, 'Modifiers', x.modifier, 'Modifiers', 'Effects while active:'),
            blockSection(page, 'Potential', x.potential, 'Potential', 'Conditions for this edict to be shown at all (potential):'),
            blockSection(page, 'Allow', x.allow, 'allow',
                'Conditions to enact it (allow; not shown on the interactive page):'),
            blockSection(page, 'AI weight', x.ai_weight, 'ai_weight',
                'How strongly the AI prefers this edict (not shown on the interactive page):'),
            crossRefSections(page, 'edict', x.id),
            page.remainingFields(x, handled),
        ]);
    },
};
