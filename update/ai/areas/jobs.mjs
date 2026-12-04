// Area module: jobs (search_index m="economy", t="job").
//
// Mirrors the Jobs tab of economy.html (js/pages/economy-hub.js): list row
// (category, building icon) and detail panel (ID, category, Info: building icon,
// condition, capped by modifier; Resources / Modifiers / Potential / Possible /
// Weight via SharedRender.dualView -> Humanize), plus possible_pre_triggers,
// description, which buildings/districts/deposits provide the job and
// resource-index links.
import { code } from '../lib/markdown.mjs';
import * as E from './_economy_shared.mjs';

const NO_CATEGORY = 'No category';

export default {
    area: 'jobs',
    title: 'Jobs',
    typeLabel: 'Job',
    description: 'All pop jobs: what they produce and consume, their modifiers, who may work them, how the game weights them, and which buildings, districts and deposits provide them.',
    indexNote: 'Grouped by job category (as in the category filter of the wiki); sorted by name. Each line: name, ID, category.',
    covers: [E.PAIR.job],
    locModules: E.LOC_MODULES,

    async load(ctx) {
        const s = E.initShared(ctx);
        return s.jobs.map(j => {
            const name = E.itemName(ctx, j);
            const sum = [j.category || NO_CATEGORY.toLowerCase()];
            if (j.building_icon) sum.push(j.building_icon);
            const n = (s.providedBy.get(j.id) || []).length;
            if (n) sum.push(`provided by ${n}`);
            return {
                m: E.PAIR.job[0], t: E.PAIR.job[1], id: j.id,
                name,
                group: [j.category || NO_CATEGORY],
                sortKey: [name, j.id],
                summary: sum.join(', '),
                humanUrl: E.humanUrl('jobs', j.id),
                data: j,
            };
        });
    },

    render(item, page) {
        const j = item.data;
        const ctx = page.ctx;
        const out = [];
        const handled = new Set(['id', 'name_key']);
        const use = (...k) => k.forEach(x => handled.add(x));
        const push = (s) => { if (s) out.push(s); };

        use('category', 'building_icon', 'condition', 'is_capped_by_modifier', 'icon', 'source_file');
        push(E.propertiesSection(E.ui(ctx, 'ui.detail.info', 'Info'), [
            [E.ui(ctx, 'ui.meta.category', 'Category'), j.category ? code(j.category) : 'None'],
            [E.ui(ctx, 'ui.meta.building_icon', 'Building Icon'), j.building_icon ? code(j.building_icon) : ''],
            [E.ui(ctx, 'ui.meta.condition', 'Condition'), j.condition ? E.valueText(j.condition) : ''],
            [E.ui(ctx, 'ui.meta.capped_by_modifier', 'Capped by Modifier'), E.valueText(j.is_capped_by_modifier)],
            ['Icon', j.icon ? code(j.icon) : ''],
            [E.ui(ctx, 'ui.meta.file', 'File'), j.source_file ? code(j.source_file) : ''],
        ]));

        push(E.descriptionSection(ctx, `${j.name_key}_desc`));

        use('resources', 'modifier', 'potential', 'possible', 'possible_pre_triggers', 'weight', 'on_build_complete');
        push(E.humanizeSection(page, j.resources, E.ui(ctx, 'ui.detail.resources', 'Resources'), 'Resources',
            'What this job produces and consumes:'));
        push(E.resourceLinksSection(page, 'jobs', j.id, 'job'));
        push(E.humanizeSection(page, j.modifier, E.ui(ctx, 'ui.detail.modifiers', 'Modifiers'), 'Modifiers'));
        push(E.humanizeSection(page, j.potential, E.ui(ctx, 'ui.detail.potential', 'Potential'), 'Potential'));
        push(E.humanizeSection(page, j.possible_pre_triggers, 'Possible (pre-triggers)', 'possible_pre_triggers',
            'Basic conditions a pop must meet to take this job (`possible_pre_triggers`):'));
        push(E.humanizeSection(page, j.possible, E.ui(ctx, 'ui.detail.possible', 'Possible'), 'Possible',
            'Further conditions for a pop to work this job (`possible`):'));
        push(E.humanizeSection(page, j.weight, E.ui(ctx, 'ui.detail.weight', 'Weight'), 'Weight',
            'How strongly pops are drawn to this job (`weight`):'));
        push(E.humanizeSection(page, j.on_build_complete, E.ui(ctx, 'ui.detail.on_build_complete', 'On Build Complete'), 'On Build Complete'));
        push(E.providedBySection(page, j.id));
        push(E.customTooltipSection(page, j, [['possible', 'Possible'], ['possible_pre_triggers', 'Possible (pre-triggers)'], ['modifier', 'Modifiers']]));

        push(page.remainingFields(j, handled));
        return out.join('\n\n');
    },
};
