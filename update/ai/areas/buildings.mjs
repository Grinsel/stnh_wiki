// Area module: buildings (search_index m="buildings", t="building").
//
// Mirrors the Buildings tab of economy.html (js/pages/economy-hub.js): list row
// (category, build time, number of tech prerequisites) and detail panel (ID,
// category, build time, capital badge, source file, prerequisites, upgrades to,
// Resources / Modifiers / Potential via SharedRender.dualView -> Humanize), plus
// the fields the panel does not show (allow, ai_weight, building sets, ...),
// description, jobs provided, upgrade chain and resource-index links.
import { escapeMd, code, bullets, formatInt } from '../lib/markdown.mjs';
import * as E from './_economy_shared.mjs';

function buildTimeText(v) {
    return typeof v === 'number' ? `${formatInt(v)} days` : (v == null ? '' : E.valueText(v));
}

/** Linear upgrade chain through `id` (root first). Guards against cycles. */
function upgradeChain(id) {
    const s = E.shared();
    const seen = new Set([id]);
    let root = id;
    for (;;) {
        const prev = s.upgradedFrom.get(root);
        if (!prev || !prev.length || seen.has(prev[0])) break;
        root = prev[0];
        seen.add(root);
    }
    const chain = [root];
    const visited = new Set([root]);
    let cur = root;
    for (;;) {
        const b = s.buildingById.get(cur);
        const next = b && b.upgrades && b.upgrades[0];
        if (!next || visited.has(next)) break;
        chain.push(next);
        visited.add(next);
        cur = next;
    }
    return chain;
}

export default {
    area: 'buildings',
    title: 'Buildings',
    typeLabel: 'Building',
    description: 'All planet buildings: category, build cost and time, upkeep, production, jobs provided, conditions, modifiers, tech prerequisites and upgrade chains.',
    indexNote: 'Grouped by building category; sorted by name. Each line: name, ID, category, build time, number of required technologies.',
    covers: [E.PAIR.building],
    locModules: E.LOC_MODULES,

    async load(ctx) {
        const s = E.initShared(ctx);
        return s.buildings.map(b => {
            const name = E.itemName(ctx, b);
            const cat = E.buildingCategoryLabel(ctx, b.category);
            const sum = [cat];
            if (b.base_buildtime) sum.push(`build time ${b.base_buildtime}`);
            if (b.prerequisites && b.prerequisites.length) sum.push(`${b.prerequisites.length} tech prerequisite${b.prerequisites.length === 1 ? '' : 's'}`);
            if (b.capital) sum.push('capital');
            return {
                m: E.PAIR.building[0], t: E.PAIR.building[1], id: b.id,
                name,
                group: [cat || 'Uncategorised'],
                sortKey: [name, b.id],
                summary: sum.filter(Boolean).join(', '),
                humanUrl: E.humanUrl('buildings', b.id),
                data: b,
            };
        });
    },

    render(item, page) {
        const b = item.data;
        const ctx = page.ctx;
        const out = [];
        const handled = new Set(['id', 'name_key']);
        const use = (...k) => k.forEach(x => handled.add(x));
        const push = (s) => { if (s) out.push(s); };

        // --- Properties (detail-meta row + fields the panel does not show) ---
        use('category', 'base_buildtime', 'capital', 'can_build', 'can_demolish', 'base_cap_amount',
            'building_sets', 'set_flags', 'icon_key', 'source_file');
        push(E.propertiesSection('Properties', [
            [E.ui(ctx, 'ui.meta.category', 'Category'), `${escapeMd(E.buildingCategoryLabel(ctx, b.category))} (${code(b.category)})`],
            [E.ui(ctx, 'ui.meta.build_time', 'Build Time'), buildTimeText(b.base_buildtime)],
            [E.ui(ctx, 'ui.badge.capital', 'Capital') + ' building', b.capital ? 'Yes' : 'No'],
            ['Can be built', E.valueText(b.can_build)],
            ['Can be demolished', E.valueText(b.can_demolish)],
            ['Base cap amount', E.isEmpty(b.base_cap_amount) ? '' : E.valueText(b.base_cap_amount)],
            ['Building sets', (b.building_sets || []).map(code).join(', ')],
            ['Set flags', (b.set_flags || []).map(x => code(typeof x === 'string' ? x : JSON.stringify(x))).join(', ')],
            ['Icon', b.icon_key ? code(b.icon_key) : ''],
            [E.ui(ctx, 'ui.meta.file', 'File'), b.source_file ? code(b.source_file) : ''],
        ]));

        push(E.descriptionSection(ctx, `${b.name_key}_desc`));

        // --- Prerequisites (tech links) ---
        use('prerequisites');
        push(E.prerequisitesSection(page, b.prerequisites, 'building'));

        // --- Upgrades (detail panel "Upgrades To") + reverse + chain ---
        use('upgrades');
        const ups = b.upgrades || [];
        if (ups.length) push(`## ${E.ui(ctx, 'ui.detail.upgrades_to', 'Upgrades To')}\n\n${bullets(ups.map(u => page.ref(...E.PAIR.building, u)))}`);
        const from = E.shared().upgradedFrom.get(b.id) || [];
        if (from.length) push(`## Upgraded from\n\n${bullets(from.map(u => page.ref(...E.PAIR.building, u)))}`);
        const chain = upgradeChain(b.id);
        if (chain.length > 1) {
            const lines = chain.map((id, i) => `${i + 1}. ${page.ref(...E.PAIR.building, id)}${id === b.id ? ' (this building)' : ''}`);
            push(`## Upgrade chain (${chain.length} levels)\n\n${lines.join('\n')}`);
        }

        // --- dualView sections, same order and labels as the detail panel ---
        use('resources', 'modifier', 'potential', 'on_build_complete', 'allow', 'ai_weight');
        push(E.humanizeSection(page, b.resources, E.ui(ctx, 'ui.detail.resources', 'Resources'), 'Resources',
            'Cost to build, upkeep and production:'));
        push(E.jobsProvidedSection(page, b, 'building'));
        push(E.resourceLinksSection(page, 'buildings', b.id, 'building'));
        push(E.humanizeSection(page, b.modifier, E.ui(ctx, 'ui.detail.modifiers', 'Modifiers'), 'Modifiers'));
        push(E.humanizeSection(page, b.potential, E.ui(ctx, 'ui.detail.potential', 'Potential'), 'Potential',
            'Conditions for the building to appear in the build list (`potential`):'));
        push(E.humanizeSection(page, b.allow, 'Allow', 'allow',
            'Conditions that must be met to build it (`allow`):'));
        push(E.humanizeSection(page, b.on_build_complete, E.ui(ctx, 'ui.detail.on_build_complete', 'On Build Complete'), 'On Build Complete'));
        push(E.humanizeSection(page, b.ai_weight, 'AI weight', 'ai_weight',
            'How strongly the AI prefers to build it:'));
        push(E.customTooltipSection(page, b, [['potential', 'Potential'], ['allow', 'Allow'], ['modifier', 'Modifiers']]));

        push(page.remainingFields(b, handled));
        return out.join('\n\n');
    },
};
