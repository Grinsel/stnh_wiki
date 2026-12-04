// Area module: districts (search_index m="buildings", t="district").
//
// Mirrors the Districts tab of economy.html (js/pages/economy-hub.js): detail
// panel (ID, build time, source file, Resources / Modifiers / Potential via
// SharedRender.dualView -> Humanize), plus the fields the panel does not show
// (prerequisites, allow, cap flag, minimum for deposits), description, jobs
// provided and resource-index links. The list row shows no extra meta.
import { code, formatInt } from '../lib/markdown.mjs';
import * as E from './_economy_shared.mjs';

export default {
    area: 'districts',
    title: 'Districts',
    typeLabel: 'District',
    description: 'All planet districts: build cost and time, upkeep, production, jobs and housing provided, conditions and modifiers.',
    indexNote: 'Sorted by name. Each line: name, ID, build time.',
    covers: [E.PAIR.district],
    locModules: E.LOC_MODULES,

    async load(ctx) {
        const s = E.initShared(ctx);
        return s.districts.map(d => {
            const name = E.itemName(ctx, d);
            const sum = [];
            if (d.base_buildtime) sum.push(`build time ${d.base_buildtime}`);
            if (d.prerequisites && d.prerequisites.length) sum.push(`${d.prerequisites.length} tech prerequisite${d.prerequisites.length === 1 ? '' : 's'}`);
            return {
                m: E.PAIR.district[0], t: E.PAIR.district[1], id: d.id,
                name,
                group: [],
                sortKey: [name, d.id],
                summary: sum.join(', '),
                humanUrl: E.humanUrl('districts', d.id),
                data: d,
            };
        });
    },

    render(item, page) {
        const d = item.data;
        const ctx = page.ctx;
        const out = [];
        const handled = new Set(['id', 'name_key']);
        const use = (...k) => k.forEach(x => handled.add(x));
        const push = (s) => { if (s) out.push(s); };

        use('base_buildtime', 'is_capped_by_modifier', 'min_for_deposits_on_planet', 'source_file', 'category');
        push(E.propertiesSection('Properties', [
            [E.ui(ctx, 'ui.meta.category', 'Category'), d.category ? code(d.category) : ''],
            [E.ui(ctx, 'ui.meta.build_time', 'Build Time'), typeof d.base_buildtime === 'number' ? `${formatInt(d.base_buildtime)} days` : (d.base_buildtime == null ? '' : E.valueText(d.base_buildtime))],
            [E.ui(ctx, 'ui.meta.capped_by_modifier', 'Capped by Modifier'), E.valueText(d.is_capped_by_modifier)],
            ['Minimum for deposits on planet', d.min_for_deposits_on_planet == null ? '' : E.valueText(d.min_for_deposits_on_planet)],
            [E.ui(ctx, 'ui.meta.file', 'File'), d.source_file ? code(d.source_file) : ''],
        ]));

        push(E.descriptionSection(ctx, `${d.name_key}_desc`));

        use('prerequisites');
        push(E.prerequisitesSection(page, d.prerequisites, 'district'));

        use('resources', 'modifier', 'potential', 'on_build_complete', 'allow');
        push(E.humanizeSection(page, d.resources, E.ui(ctx, 'ui.detail.resources', 'Resources'), 'Resources',
            'Cost to build, upkeep and production:'));
        push(E.jobsProvidedSection(page, d, 'district'));
        push(E.resourceLinksSection(page, 'districts', d.id, 'district'));
        push(E.humanizeSection(page, d.modifier, E.ui(ctx, 'ui.detail.modifiers', 'Modifiers'), 'Modifiers'));
        push(E.humanizeSection(page, d.potential, E.ui(ctx, 'ui.detail.potential', 'Potential'), 'Potential',
            'Conditions for the district to be available on a planet (`potential`):'));
        push(E.humanizeSection(page, d.allow, 'Allow', 'allow',
            'Conditions that must be met to build it (`allow`):'));
        push(E.humanizeSection(page, d.on_build_complete, E.ui(ctx, 'ui.detail.on_build_complete', 'On Build Complete'), 'On Build Complete'));
        push(E.customTooltipSection(page, d, [['potential', 'Potential'], ['allow', 'Allow'], ['modifier', 'Modifiers']]));

        push(page.remainingFields(d, handled));
        return out.join('\n\n');
    },
};
