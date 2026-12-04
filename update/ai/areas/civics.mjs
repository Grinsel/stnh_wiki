// Area module: civics and origins (search_index m="governments", t="civic").
//
// Mirrors governments.html, tab "Civics" (js/pages/governments.js): list row
// (name, id, "Origin" badge), detail panel (origin badge, file, description,
// modifiers, requirements = possible, potential). The page's "Origins only"
// filter uses is_origin; origins are marked and grouped the same way here.
// Fields the page does not show (playable, pickable at start, modification,
// random weight) are rendered with readable labels.
import {
    loadGovernance, baseSpec, descriptionSection, blockSection, crossRefSections, propsSection,
    join, escapeMd, code, yesNo,
} from './_governance_shared.mjs';

/** Index group by defining file (the page has no grouping; the file is shown as "File"). */
const FILE_GROUPS = {
    '00_civics.txt': 'Standard civics (00_civics.txt)',
    '01_special_civics.txt': 'Special civics (01_special_civics.txt)',
    '02_gestalt_civics.txt': 'Gestalt civics (02_gestalt_civics.txt)',
    '03_corporate_civics.txt': 'Corporate civics (03_corporate_civics.txt)',
    'sth_civics.txt': 'New Horizons civics (sth_civics.txt)',
};

function fileGroup(x) {
    return FILE_GROUPS[x.source_file] || `Other civics (${x.source_file || 'unknown file'})`;
}

export default {
    area: 'civics',
    title: 'Civics and origins',
    typeLabel: 'Civic',
    description: 'Civics and origins an empire picks at creation (or later): effects, requirements, exclusions, and which councilors, governments and empires use them.',
    indexNote: 'Origins (entries marked is_origin) in their own group "Origins", civics grouped by the mod file that defines them; sorted by name. Each line: name, ID, flags (origin, not pickable at start, cannot be changed later).',
    covers: [['governments', 'civic']],
    locModules: ['governments'],

    async load(ctx) {
        const st = loadGovernance(ctx);
        return st.raw.civic.map(x => {
            const spec = baseSpec('civic', x);
            if (x.is_origin) spec.typeLabel = 'Origin';
            spec.group = [x.is_origin ? 'Origins' : fileGroup(x)];
            const flags = [];
            if (x.is_origin) flags.push('origin');
            if (x.pickable_at_start === false) flags.push('not pickable at start');
            if (x.modification === false) flags.push('cannot be changed later');
            spec.summary = flags.join(', ');
            return spec;
        });
    },

    render(item, page) {
        const x = item.data;
        const ctx = page.ctx;
        const handled = new Set(['id', 'name_key', 'icon', 'source_file', 'is_origin', 'potential', 'possible',
            'modifier', 'playable', 'pickable_at_start', 'modification', 'random_weight']);
        const props = [
            `**Kind:** ${x.is_origin ? 'Origin' : 'Civic'}`,
            `**Pickable at game start:** ${yesNo(x.pickable_at_start)}`,
            `**Can be changed after game start (modification):** ${yesNo(x.modification)}`,
            `**File:** ${code(x.source_file)}`,
        ];
        if (x.icon) props.push(`**Icon:** ${code(x.icon)}`);
        return join([
            propsSection(props),
            descriptionSection(ctx, x),
            blockSection(page, 'Modifiers', x.modifier, 'Modifiers', 'Effects while this civic is active:'),
            blockSection(page, 'Requirements', x.possible, 'Requirements',
                'Conditions to pick this civic (possible):'),
            blockSection(page, 'Potential', x.potential, 'Potential',
                'Conditions for this civic to be offered at all (potential):'),
            blockSection(page, 'Playable', x.playable, 'playable',
                'Game-wide condition (for example a required DLC) for the civic to be playable (not shown on the interactive page):'),
            blockSection(page, 'Random weight', x.random_weight, 'weight',
                'Weight when a random or AI empire picks civics (not shown on the interactive page):'),
            crossRefSections(page, 'civic', x.id),
            page.remainingFields(x, handled),
        ]);
    },
};
