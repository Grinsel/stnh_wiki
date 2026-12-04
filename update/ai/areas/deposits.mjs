// Area module: planet deposits (search_index m="economy", t="deposit").
//
// Mirrors the Deposits tab of economy.html (js/pages/economy-hub.js): list row
// (category, "Colonizable" badge) and detail panel (ID, category, Info: null
// deposit, for colonizable; Resources / Modifiers / Potential / Drop Weight via
// SharedRender.dualView -> Humanize), plus description, jobs provided and
// resource-index links.
import { code } from '../lib/markdown.mjs';
import * as E from './_economy_shared.mjs';

const NO_CATEGORY = 'No category';

/** "+1 Food, +2 Minerals" from a raw produces block (only plain resource = number pairs). */
function produceSummary(ctx, d) {
    const p = d.resources && d.resources.produces;
    if (!p || typeof p !== 'object') return '';
    const s = E.shared();
    const parts = [];
    for (const k of Object.keys(p).sort()) {
        if (typeof p[k] !== 'number' || !s.resourceById.has(k)) continue;
        parts.push(`${p[k] >= 0 ? '+' : ''}${p[k]} ${E.itemName(ctx, s.resourceById.get(k))}`);
    }
    return parts.join(' ');
}

export default {
    area: 'deposits',
    title: 'Deposits',
    typeLabel: 'Deposit',
    description: 'All planet deposits (resource deposits and blockers): what they produce, their modifiers, where they can appear and how often.',
    indexNote: 'Grouped by deposit category (raw category ID as in the wiki filter; most deposits have none); sorted by name. Each line: name, ID, category, flags, production.',
    covers: [E.PAIR.deposit],
    locModules: E.LOC_MODULES,

    async load(ctx) {
        const s = E.initShared(ctx);
        return s.deposits.map(d => {
            const name = E.itemName(ctx, d);
            const sum = [d.category || NO_CATEGORY.toLowerCase()];
            if (d.is_for_colonizable) sum.push('colonizable');
            if (d.is_null) sum.push('null deposit');
            const prod = produceSummary(ctx, d);
            if (prod) sum.push(`produces ${prod}`);
            if (E.jobsProvided(d).length) sum.push('provides jobs');
            return {
                m: E.PAIR.deposit[0], t: E.PAIR.deposit[1], id: d.id,
                name,
                group: [d.category || NO_CATEGORY],
                sortKey: [name, d.id],
                summary: sum.join(', '),
                humanUrl: E.humanUrl('deposits', d.id),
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

        use('category', 'is_null', 'is_for_colonizable', 'icon', 'source_file');
        push(E.propertiesSection(E.ui(ctx, 'ui.detail.info', 'Info'), [
            [E.ui(ctx, 'ui.meta.category', 'Category'), d.category ? code(d.category) : 'None'],
            [E.ui(ctx, 'ui.meta.null_deposit', 'Null Deposit'), E.valueText(!!d.is_null)],
            [E.ui(ctx, 'ui.meta.for_colonizable', 'For Colonizable'), E.valueText(!!d.is_for_colonizable)],
            ['Icon', d.icon ? code(d.icon) : ''],
            [E.ui(ctx, 'ui.meta.file', 'File'), d.source_file ? code(d.source_file) : ''],
        ]));

        push(E.descriptionSection(ctx, `${d.name_key}_desc`));

        use('resources', 'modifier', 'potential', 'drop_weight', 'weight', 'on_build_complete');
        push(E.humanizeSection(page, d.resources, E.ui(ctx, 'ui.detail.resources', 'Resources'), 'Resources',
            'Production (and cost to clear, for blockers):'));
        push(E.jobsProvidedSection(page, d, 'deposit'));
        push(E.resourceLinksSection(page, 'deposits', d.id, 'deposit'));
        push(E.humanizeSection(page, d.modifier, E.ui(ctx, 'ui.detail.modifiers', 'Modifiers'), 'Modifiers'));
        push(E.humanizeSection(page, d.potential, E.ui(ctx, 'ui.detail.potential', 'Potential'), 'Potential',
            'Conditions for the deposit to be possible on a planet (`potential`):'));
        push(E.humanizeSection(page, d.drop_weight, E.ui(ctx, 'ui.detail.drop_weight', 'Drop Weight'), 'Drop Weight',
            'How likely the deposit is to be generated (`drop_weight`):'));
        push(E.humanizeSection(page, d.weight, E.ui(ctx, 'ui.detail.weight', 'Weight'), 'Weight'));
        push(E.humanizeSection(page, d.on_build_complete, E.ui(ctx, 'ui.detail.on_build_complete', 'On Build Complete'), 'On Build Complete'));
        push(E.customTooltipSection(page, d, [['potential', 'Potential'], ['drop_weight', 'Drop Weight'], ['modifier', 'Modifiers']]));

        push(page.remainingFields(d, handled));
        return out.join('\n\n');
    },
};
