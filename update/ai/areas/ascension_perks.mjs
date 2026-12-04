// Area module: ascension perks (search_index m="governments", t="ascension_perk").
//
// Mirrors governments.html, tab "Ascension Perks" (js/pages/governments.js):
// detail panel (file, description, modifiers, requirements = possible,
// potential, prerequisites = required technologies, required traditions,
// minimum number of perks, required empire flags, on enabled). The AI weight
// (not shown on the page) is rendered with a readable label.
import {
    loadGovernance, baseSpec, descriptionSection, blockSection, techSection, crossRefSections,
    propsSection, join, escapeMd, code, bullets, govRef, govName,
} from './_governance_shared.mjs';

const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);

export default {
    area: 'ascension_perks',
    title: 'Ascension perks',
    typeLabel: 'Ascension perk',
    description: 'Ascension perks: effects, required traditions and technologies, minimum number of earlier perks, and empire-specific perks.',
    indexNote: 'Sorted by name. Each line: name, ID, requirements in short.',
    covers: [['governments', 'ascension_perk']],
    locModules: ['governments'],

    async load(ctx) {
        const st = loadGovernance(ctx);
        return st.raw.ascension_perk.map(x => {
            const spec = baseSpec('ascension_perk', x);
            const parts = [];
            if (typeof x.min_perks === 'number' && x.min_perks) parts.push(`${x.min_perks}+ perks`);
            const tr = list(x.required_traditions);
            if (tr.length) parts.push(`tradition${tr.length === 1 ? '' : 's'}: ${tr.map(id => govName('tradition', id)).join(', ')}`);
            const te = list(x.required_technologies);
            if (te.length) parts.push(`${te.length} tech prerequisite${te.length === 1 ? '' : 's'}`);
            const fl = list(x.required_flags);
            if (fl.length) parts.push(`empire: ${fl.join(', ')}`);
            spec.summary = parts.join('; ');
            return spec;
        });
    },

    render(item, page) {
        const x = item.data;
        const ctx = page.ctx;
        const handled = new Set(['id', 'name_key', 'icon', 'source_file', 'modifier', 'possible', 'potential',
            'required_technologies', 'required_traditions', 'min_perks', 'required_flags', 'on_enabled', 'ai_weight',
            'tradition_swap']);
        const props = [`**File:** ${code(x.source_file)}`];
        if (x.icon) props.push(`**Icon:** ${code(x.icon)}`);

        const tr = list(x.required_traditions);
        const fl = list(x.required_flags);
        return join([
            propsSection(props),
            descriptionSection(ctx, x),
            blockSection(page, 'Modifiers', x.modifier, 'Modifiers', 'Effects of this perk:'),
            blockSection(page, 'Requirements', x.possible, 'Requirements', 'Conditions to pick this perk (possible):'),
            blockSection(page, 'Potential', x.potential, 'Potential', 'Conditions for this perk to be shown at all (potential):'),
            techSection(page, 'Prerequisites', x.required_technologies, 'Technologies that must be researched first:'),
            tr.length ? `## Required traditions\n\nTradition entries that must be adopted:\n\n${bullets(tr.map(id => govRef(page, 'tradition', id)))}` : '',
            (typeof x.min_perks === 'number' && x.min_perks)
                ? `## Required ascension perks\n\n${x.min_perks}+ already activated (number of ascension perks the empire must already have).` : '',
            fl.length ? `## Required empire\n\nOnly for empires with these country flags:\n\n${bullets(fl.map(f => code(f)))}` : '',
            blockSection(page, 'On enabled', x.on_enabled, 'On Enabled', 'Happens when this perk is picked:'),
            blockSection(page, 'Tradition swaps', x.tradition_swap, 'Tradition Swaps'),
            blockSection(page, 'AI weight', x.ai_weight, 'ai_weight',
                'How strongly the AI prefers this perk (not shown on the interactive page):'),
            crossRefSections(page, 'ascension_perk', x.id),
            page.remainingFields(x, handled),
        ]);
    },
};
