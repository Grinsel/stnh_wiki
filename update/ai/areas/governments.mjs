// Area module: governments (search_index m="governments", t="government").
//
// Mirrors governments.html, tab "Governments" (js/pages/governments.js):
// list row (name, id, ruler title), detail panel (ruler, file, description,
// requirements = possible, weight). Plus cross references (mentioned civics/
// authorities, empires starting with this government).
import {
    loadGovernance, baseSpec, descriptionSection, blockSection, crossRefSections, propsSection,
    join, escapeMd, code,
} from './_governance_shared.mjs';

function rulerTitle(ctx, k) {
    if (!k) return '';
    return ctx.I18n.t(k) || k;
}

export default {
    area: 'governments',
    title: 'Governments',
    typeLabel: 'Government',
    description: 'Government forms (the named regime an empire gets from its authority, ethics and civics): ruler titles, requirements and selection weight.',
    indexNote: 'Sorted by name. Each line: name, ID, ruler title.',
    covers: [['governments', 'government']],
    locModules: ['governments'],

    async load(ctx) {
        const st = loadGovernance(ctx);
        return st.raw.government.map(x => {
            const spec = baseSpec('government', x);
            const rt = rulerTitle(ctx, x.ruler_title);
            spec.summary = rt ? `ruler: ${rt}` : '';
            return spec;
        });
    },

    render(item, page) {
        const x = item.data;
        const ctx = page.ctx;
        const handled = new Set(['id', 'name_key', 'source_file', 'ruler_title', 'ruler_title_female', 'possible', 'weight']);
        const props = [];
        if (x.ruler_title) props.push(`**Ruler title:** ${escapeMd(rulerTitle(ctx, x.ruler_title))} (${code(x.ruler_title)})`);
        if (x.ruler_title_female) props.push(`**Ruler title (female):** ${escapeMd(rulerTitle(ctx, x.ruler_title_female))} (${code(x.ruler_title_female)})`);
        props.push(`**File:** ${code(x.source_file)}`);
        return join([
            propsSection(props),
            descriptionSection(ctx, x),
            blockSection(page, 'Requirements', x.possible, 'Requirements',
                'An empire gets this government form when all of these conditions are met (possible):'),
            blockSection(page, 'Weight', x.weight, 'Weight',
                'Priority when several government forms qualify (higher wins):'),
            crossRefSections(page, 'government', x.id),
            page.remainingFields(x, handled),
        ]);
    },
};
