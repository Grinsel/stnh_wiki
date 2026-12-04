// Area module: authorities (search_index m="governments", t="authority").
//
// Mirrors governments.html, tab "Authorities" (js/pages/governments.js): list
// row (name, id, election type), detail panel (election type, "Has Heir"
// badge, file, description, modifiers, requirements = possible). Fields the
// page does not show (election term, reform, agendas, mandates) are rendered
// with readable labels.
import {
    loadGovernance, baseSpec, descriptionSection, blockSection, crossRefSections, propsSection,
    join, escapeMd, code, yesNo,
} from './_governance_shared.mjs';

export default {
    area: 'authorities',
    title: 'Authorities',
    typeLabel: 'Authority',
    description: 'Authorities (democratic, oligarchic, dictatorial, imperial and special forms): elections, heirs, effects and requirements.',
    indexNote: 'Sorted by name. Each line: name, ID, election type.',
    covers: [['governments', 'authority']],
    locModules: ['governments'],

    async load(ctx) {
        const st = loadGovernance(ctx);
        return st.raw.authority.map(x => {
            const spec = baseSpec('authority', x);
            const parts = [];
            if (x.election_type) parts.push(`election: ${x.election_type}`);
            if (x.has_heir) parts.push('has heir');
            spec.summary = parts.join(', ');
            return spec;
        });
    },

    render(item, page) {
        const x = item.data;
        const ctx = page.ctx;
        const handled = new Set(['id', 'name_key', 'icon', 'source_file', 'election_type', 'has_heir', 'election_term_years',
            'can_reform', 'has_agendas', 'uses_mandates', 'possible', 'modifier']);
        const props = [
            `**Election type:** ${x.election_type ? escapeMd(x.election_type) : 'none listed'}`,
            `**Has heir:** ${yesNo(x.has_heir)}`,
        ];
        if (typeof x.election_term_years === 'number') props.push(`**Election term:** ${x.election_term_years} years (not shown on the interactive page)`);
        props.push(`**Can reform government (can_reform):** ${yesNo(x.can_reform)} (not shown on the interactive page)`);
        props.push(`**Has agendas (has_agendas):** ${yesNo(x.has_agendas)} (not shown on the interactive page)`);
        props.push(`**Uses mandates (uses_mandates):** ${yesNo(x.uses_mandates)} (not shown on the interactive page)`);
        props.push(`**File:** ${code(x.source_file)}`);
        if (x.icon) props.push(`**Icon:** ${code(x.icon)}`);
        return join([
            propsSection(props),
            descriptionSection(ctx, x),
            blockSection(page, 'Modifiers', x.modifier, 'Modifiers', 'Effects of this authority:'),
            blockSection(page, 'Requirements', x.possible, 'Requirements',
                'Conditions to choose this authority (possible):'),
            crossRefSections(page, 'authority', x.id),
            page.remainingFields(x, handled),
        ]);
    },
};
