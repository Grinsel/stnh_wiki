// Area module: resources (search_index m="economy", t="resource").
//
// Mirrors the Resources tab of economy.html (js/pages/economy-hub.js): list row
// (economic/strategic, tradable, producer/consumer/modifier counts), detail
// panel Info (source as "Category", tradable, market price, market supply, max
// stockpile, AI weight), description, prerequisites and the producer / consumer
// / modifier sections from assets/resource_producers.json
// (buildResourceProducerSections), plus the default-visibility rule of the tab.
import { escapeMd, code, bullets } from '../lib/markdown.mjs';
import * as E from './_economy_shared.mjs';

// Copies of the constants in economy-hub.js (resCategoryOf, resourceIsUsed).
const ECONOMIC_RES = new Set([
    'energy', 'minerals', 'food',
    'alloys', 'consumer_goods', 'unity', 'influence', 'trade',
    'physics_research', 'society_research', 'engineering_research',
]);
const RESOURCE_FORCED_VISIBLE = new Set(['sr_living_metal', 'sr_dark_matter', 'sr_new_horizons']);
const RESOURCE_FORCED_HIDDEN = new Set(['astral_threads', 'rare_crystals']);

function resCategoryOf(r) {
    return ECONOMIC_RES.has(r.id) ? 'economic' : 'strategic';
}

function indexEntry(id) {
    const ri = E.shared().resourceIndex;
    return (ri && ri.by_resource && ri.by_resource[id]) || null;
}

function resourceIsUsed(r) {
    if (RESOURCE_FORCED_HIDDEN.has(r.id)) return false;
    if (RESOURCE_FORCED_VISIBLE.has(r.id)) return true;
    const e = indexEntry(r.id);
    if (!e) return false;
    return !!((e.producers && e.producers.length) || (e.consumers && e.consumers.length) || (e.modifiers && e.modifiers.length));
}

function refFor(page, module, id) {
    const pair = E.RI_MODULE_PAIR[module];
    return pair ? page.ref(pair[0], pair[1], id) : `${code(id)} (${escapeMd(module)})`;
}

/** Producers / consumers grouped by module in PRODUCER_LABELS order (data order inside a group). */
function groupedLinks(page, list, sign) {
    const grouped = new Map();
    for (const p of list) {
        if (!grouped.has(p.module)) grouped.set(p.module, []);
        grouped.get(p.module).push(p);
    }
    const order = [...Object.keys(E.PRODUCER_LABELS), ...[...grouped.keys()].filter(k => !(k in E.PRODUCER_LABELS)).sort()];
    const parts = [];
    for (const mk of order) {
        const l = grouped.get(mk);
        if (!l || !l.length) continue;
        parts.push(`### ${escapeMd(E.PRODUCER_LABELS[mk] || mk)} (${l.length})\n\n${bullets(l.map(p => `${refFor(page, p.module, p.id)} ${sign}${escapeMd(String(p.flat))}`))}`);
    }
    return parts.join('\n\n');
}

export default {
    area: 'resources',
    title: 'Resources',
    typeLabel: 'Resource',
    description: 'All resources (energy, minerals, research, strategic resources, ...): market data, description, required technologies, and every building, district, job, deposit, megastructure, relic, edict, tradition and so on that produces, consumes or modifies them.',
    indexNote: 'Grouped like the wiki filter (Economic / Strategic); sorted by name. Each line: name, ID, group, tradable, numbers of producers, consumers and modifiers; "hidden by default" marks resources the wiki hides unless "Show unused" is ticked.',
    covers: [E.PAIR.resource],
    locModules: E.LOC_MODULES,

    async load(ctx) {
        const s = E.initShared(ctx);
        return s.resources.map(r => {
            const name = E.itemName(ctx, r);
            const e = indexEntry(r.id);
            const sum = [resCategoryOf(r)];
            if (r.tradable) sum.push('tradable');
            const pc = e && e.producers ? e.producers.length : 0;
            const cc = e && e.consumers ? e.consumers.length : 0;
            const mc = e && e.modifiers ? e.modifiers.length : 0;
            if (pc) sum.push(`${pc} producers`);
            if (cc) sum.push(`${cc} consumers`);
            if (mc) sum.push(`${mc} modifiers`);
            if (!resourceIsUsed(r)) sum.push('hidden by default');
            return {
                m: E.PAIR.resource[0], t: E.PAIR.resource[1], id: r.id,
                name,
                group: [resCategoryOf(r) === 'economic' ? 'Economic' : 'Strategic'],
                sortKey: [name, r.id],
                summary: sum.join(', '),
                humanUrl: E.humanUrl('resources', r.id),
                data: r,
            };
        });
    },

    render(item, page) {
        const r = item.data;
        const ctx = page.ctx;
        const out = [];
        const handled = new Set(['id', 'name_key']);
        const use = (...k) => k.forEach(x => handled.add(x));
        const push = (s) => { if (s) out.push(s); };
        const yes = E.ui(ctx, 'ui.misc.yes', 'Yes'), no = E.ui(ctx, 'ui.misc.no', 'No');

        // --- Info (same rows as the detail panel) + further raw fields ---
        use('source', 'tradable', 'market_price', 'market_amount', 'max', 'ai_weight', 'category',
            'deficit_modifier', 'deficit_trade_conversion_mult', 'ai_wants_base', 'icon', 'source_file');
        const deficit = (() => {
            const dm = r.deficit_modifier;
            if (E.isEmpty(dm)) return '';
            if (typeof dm !== 'string') return E.valueText(dm);
            const txt = E.locText(ctx, dm);
            return txt ? `${escapeMd(txt)} (${code(dm)})` : code(dm);
        })();
        push(E.propertiesSection(E.ui(ctx, 'ui.detail.info', 'Info'), [
            [E.ui(ctx, 'ui.meta.category', 'Category'), r.source ? (r.source === 'stnh' ? 'STNH' : 'Vanilla') : ''],
            ['Wiki group', resCategoryOf(r) === 'economic' ? 'Economic' : 'Strategic'],
            ['Shown by default on the wiki', resourceIsUsed(r) ? 'Yes' : 'No (only with "Show unused")'],
            [E.ui(ctx, 'ui.resource.tradable', 'Tradable'), r.tradable ? yes : no],
            [E.ui(ctx, 'ui.resource.market_price', 'Market Price'), r.market_price ? E.valueText(r.market_price) : ''],
            [E.ui(ctx, 'ui.resource.market_supply', 'Market Supply'), r.market_amount ? E.valueText(r.market_amount) : ''],
            [E.ui(ctx, 'ui.resource.max_stockpile', 'Max Stockpile'), r.max ? E.valueText(r.max) : ''],
            [E.ui(ctx, 'ui.resource.ai_weight', 'AI Weight'), r.ai_weight != null ? E.valueText(r.ai_weight) : ''],
            ['AI wants base', r.ai_wants_base != null ? E.valueText(r.ai_wants_base) : ''],
            ['Deficit modifier', deficit],
            ['Deficit trade conversion multiplier', r.deficit_trade_conversion_mult != null ? E.valueText(r.deficit_trade_conversion_mult) : ''],
            ['Data category', r.category ? code(r.category) : ''],
            ['Icon', r.icon ? code(r.icon) : ''],
            [E.ui(ctx, 'ui.meta.file', 'File'), r.source_file ? code(r.source_file) : ''],
        ]));

        use('desc_key');
        push(E.descriptionSection(ctx, r.desc_key));

        use('prerequisites');
        push(E.prerequisitesSection(page, r.prerequisites, 'resource'));

        // --- Producers / consumers / modifiers (buildResourceProducerSections) ---
        const e = indexEntry(r.id);
        if (e && e.producers && e.producers.length) {
            push(`## ${E.ui(ctx, 'ui.resource.producers', 'Producers')} (${e.producers.length})\n\nEntries whose output (\`produces\`) includes this resource, with the flat amount:\n\n${groupedLinks(page, e.producers, '+')}`);
        }
        if (e && e.consumers && e.consumers.length) {
            push(`## ${E.ui(ctx, 'ui.resource.consumers', 'Consumers')} (${e.consumers.length})\n\nEntries whose upkeep includes this resource, with the flat amount:\n\n${groupedLinks(page, e.consumers, '-')}`);
        }
        if (e && e.modifiers && e.modifiers.length) {
            // Same order as the page: produces before others, add before mult, larger |value| first (stable).
            const mods = e.modifiers.slice().sort((a, b) => {
                if (a.axis !== b.axis) return a.axis === 'produces' ? -1 : 1;
                if (a.op !== b.op) return a.op === 'add' ? -1 : 1;
                return Math.abs(b.value) - Math.abs(a.value);
            });
            const lines = mods.map(m => `${escapeMd(E.fmtModifierValue(m))} ${escapeMd(E.axisLabel(ctx, m.axis))} from ${refFor(page, m.owner_module, m.owner_id)} (${code(m.name)})`);
            push(`## ${E.ui(ctx, 'ui.resource.modifiers', 'Modifiers Affecting This Resource')} (${mods.length})\n\nBoosts and penalties to output, upkeep or cost of this resource, and where they come from. Each line is a separate source with its own value; the lines are not one combined bonus:\n\n${bullets(lines)}`);
        }
        if (!e || !((e.producers || []).length || (e.consumers || []).length || (e.modifiers || []).length)) {
            push('## Producers, consumers and modifiers\n\nThe resource index lists no producers, consumers or modifiers for this resource (it may still appear in costs, scripted rewards or AI hints, which the index does not capture).');
        }

        push(page.remainingFields(r, handled));
        return out.join('\n\n');
    },
};
