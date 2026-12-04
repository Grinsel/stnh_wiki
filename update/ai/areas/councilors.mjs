// Area module: council positions (search_index m="governments", t="councilor").
//
// Mirrors governments.html, tab "Council" (js/pages/governments.js): list row
// (name, id, leader classes, civic name), detail panel (leader classes, civic
// link, "Required" badge, file, description, modifiers, requirements =
// possible, leader requirements = is_leader_possible).
import {
    loadGovernance, baseSpec, descriptionSection, blockSection, crossRefSections, propsSection,
    join, escapeMd, code, yesNo, govRef, govName, leaderClasses,
} from './_governance_shared.mjs';

export default {
    area: 'councilors',
    title: 'Council positions',
    typeLabel: 'Council position',
    description: 'Council positions (councilors): which leader classes can fill them, their effects, requirements and the civic that grants them.',
    indexNote: 'Grouped into positions granted by a civic and general positions; sorted by name. Each line: name, ID, leader classes, civic.',
    covers: [['governments', 'councilor']],
    locModules: ['governments'],

    async load(ctx) {
        const st = loadGovernance(ctx);
        return st.raw.councilor.map(x => {
            const spec = baseSpec('councilor', x);
            spec.group = [x.civic ? 'Granted by a civic' : 'General council positions'];
            const parts = [];
            const lc = leaderClasses(x);
            if (lc.length) parts.push(lc.join(', '));
            if (x.civic) parts.push(`civic: ${govName('civic', x.civic)}`);
            if (x.required) parts.push('required');
            spec.summary = parts.join('; ');
            return spec;
        });
    },

    render(item, page) {
        const x = item.data;
        const ctx = page.ctx;
        const handled = new Set(['id', 'name_key', 'icon', 'icon_dir', 'source_file', 'leader_class', 'civic', 'required',
            'modifier', 'possible', 'is_leader_possible']);
        const props = [];
        const lc = leaderClasses(x);
        props.push(`**Leader classes:** ${lc.length ? escapeMd(lc.join(', ')) : 'none listed'}`);
        if (x.civic) props.push(`**Civic:** ${govRef(page, 'civic', x.civic)} (the data ties this position to this civic)`);
        props.push(`**Required:** ${yesNo(x.required)}`);
        props.push(`**File:** ${code(x.source_file)}`);
        if (x.icon) props.push(`**Icon:** ${code(x.icon)}`);
        return join([
            propsSection(props),
            descriptionSection(ctx, x),
            blockSection(page, 'Modifiers', x.modifier, 'Modifiers', 'Effects of this council position:'),
            blockSection(page, 'Requirements', x.possible, 'Requirements',
                'Conditions for the empire to have this council position (possible):'),
            blockSection(page, 'Leader requirements', x.is_leader_possible, 'Leader Requirements',
                'Which leaders can be appointed (is_leader_possible):'),
            crossRefSections(page, 'councilor', x.id),
            page.remainingFields(x, handled),
        ]);
    },
};
