// Area module: traits (search_index m="empires", t="trait") — species and leader traits.
//
// Mirrors the "Traits" tab of js/pages/empires.js: list card (leader class, rarity),
// detail panel (description, Info: class / rarity / tier / cost, Modifier block via
// SharedRender.dualView -> Humanize.humanizeBlock). Adds the remaining trait data
// (opposites, prerequisites, potential, leader potential) and which pre-scripted
// empires start with the trait.
import {
    ui, loc, locMulti, kv, scalar, namedId, humanSection, descriptionSection, listSection,
    fileGroupLabel, cmpStr, isEmpty, escapeMd, code, bullets,
    displayName, nameNote,
} from './_empire_shared.mjs';

// Sub-group label from the definition file; the plain "species_traits" file is the general one.
function speciesGroup(sourceFile) {
    const l = fileGroupLabel(sourceFile);
    return l === 'Species traits' ? 'Species traits (general)' : l;
}

let traitIds = null;
let usedBy = null;   // trait id -> [{ id, role }]

function leaderClassText(lc) {
    if (Array.isArray(lc)) return lc.join(', ');
    return lc ? String(lc) : '';
}

export default {
    area: 'traits',
    title: 'Traits',
    typeLabel: 'Trait',
    description: 'All species traits and leader traits: cost, effects (modifiers), opposites, requirements and leader classes.',
    indexNote: 'Grouped into leader traits and species traits; species traits are sub-grouped by their definition file. Sorted by name. Each line: name, ID, cost or leader class, rarity, tier.',
    covers: [['empires', 'trait']],
    locModules: ['empires', 'traits'],

    async load(ctx) {
        const traits = ctx.readJson('assets/traits.json');
        traitIds = new Set(traits.map(t => t.id));
        usedBy = new Map();
        const add = (tid, ref) => {
            if (!usedBy.has(tid)) usedBy.set(tid, []);
            usedBy.get(tid).push(ref);
        };
        for (const e of ctx.readJson('assets/empires.json')) {
            for (const tid of (e.species && e.species.traits) || []) add(tid, { id: e.id, role: 'species trait' });
            if (e.ruler && e.ruler.trait) add(e.ruler.trait, { id: e.id, role: 'ruler trait' });
        }
        return traits.map(t => {
            const { name, rawName } = displayName(ctx, ctx.I18n.t(t.name_key), t.id);
            const lc = leaderClassText(t.leader_class);
            const isLeader = !!lc;
            const bits = [];
            if (typeof t.cost === 'number') bits.push(`cost ${t.cost}`);
            else if (!isEmpty(t.cost)) bits.push('conditional cost');
            if (lc) bits.push(`leader: ${lc}`);
            if (t.rarity) bits.push(`rarity ${t.rarity}`);
            if (t.tier !== '' && t.tier !== null && t.tier !== undefined) bits.push(`tier ${t.tier}`);
            return {
                m: 'empires', t: 'trait', id: t.id,
                name,
                rawName,
                group: isLeader ? ['Leader traits'] : ['Species traits', speciesGroup(t.source_file)],
                sortKey: [name, t.id],
                summary: bits.join(', '),
                humanUrl: `empires.html?tab=traits&select=${encodeURIComponent(t.id)}`,
                data: t,
            };
        });
    },

    render(item, page) {
        const t = item.data;
        const ctx = page.ctx;
        const out = [nameNote(item)];
        const handled = new Set(['id', 'name_key', 'source_file', 'icon']);
        const use = (...k) => k.forEach(x => handled.add(x));
        const traitRef = (id) => (traitIds.has(id) ? page.ref('empires', 'trait', id) : namedId(ctx, id));

        // --- Description (name_key + "_desc") ---
        out.push(descriptionSection(ctx, ui(ctx, 'ui.detail.description'), locMulti(ctx, t.name_key + '_desc')));

        // --- Info (class, rarity, tier, cost) ---
        use('leader_class', 'rarity', 'tier', 'cost', 'is_veteran_trait');
        const info = [];
        const lc = leaderClassText(t.leader_class);
        info.push(kv('Kind', lc ? 'Leader trait' : 'Species trait'));
        if (lc) info.push(kv(ui(ctx, 'ui.trait.class'), escapeMd(lc)));
        if (t.rarity) info.push(kv(ui(ctx, 'ui.trait.rarity'), escapeMd(t.rarity)));
        if (t.tier !== '' && t.tier !== null && t.tier !== undefined) info.push(kv(ui(ctx, 'ui.trait.tier'), scalar(t.tier)));
        let costBlock = null;
        if (typeof t.cost === 'number' || typeof t.cost === 'string') info.push(kv(ui(ctx, 'ui.trait.cost'), scalar(t.cost)));
        else if (isEmpty(t.cost)) info.push(kv(ui(ctx, 'ui.trait.cost'), 'none set in the data'));
        else { info.push(kv(ui(ctx, 'ui.trait.cost'), 'conditional, see below')); costBlock = t.cost; }
        info.push(kv('Veteran trait', t.is_veteran_trait ? 'Yes' : 'No'));
        if (t.icon) info.push(kv('Icon', code(t.icon)));
        info.push(kv(ui(ctx, 'ui.meta.file'), code(t.source_file || '')));
        out.push(`## ${escapeMd(ui(ctx, 'ui.detail.info'))}\n\n${bullets(info)}`);
        if (costBlock) out.push(humanSection(page, `${ui(ctx, 'ui.trait.cost')} (conditional)`, costBlock, 'cost'));

        // --- Modifier (effects) ---
        use('modifier');
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.modifier')} (effects)`, t.modifier, ui(ctx, 'ui.detail.modifier'))
            || '## Modifier (effects)\n\nNo modifiers in the data.');

        // --- Conditions (potential, leader_potential_add; the page's "possible" slot) ---
        use('possible', 'potential', 'leader_potential_add');
        out.push(humanSection(page, ui(ctx, 'ui.detail.conditions'), t.possible, ui(ctx, 'ui.detail.conditions')));
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.potential')} (who can have this trait)`, t.potential, 'potential'));
        out.push(humanSection(page, 'Leader potential (additional conditions for leaders)', t.leader_potential_add, 'leader_potential_add'));

        // --- Opposites ---
        use('opposites');
        const opp = t.opposites || [];
        out.push(opp.length
            ? listSection(`Opposites (${opp.length})`, opp.map(traitRef), 'Cannot be combined with:')
            : '## Opposites\n\nNone.');

        // --- Prerequisites (technologies) ---
        use('prerequisites');
        const pre = t.prerequisites || [];
        if (pre.length) out.push(listSection(`${ui(ctx, 'ui.detail.prerequisites')} (${pre.length})`, pre.map(id => page.ref('tech', 'technology', id)), 'Technologies required:'));

        // --- Pre-scripted empires using it ---
        const users = (usedBy.get(t.id) || []).slice().sort((a, b) => cmpStr(a.id, b.id) || cmpStr(a.role, b.role));
        if (users.length) {
            out.push(listSection(`Pre-scripted empires with this trait (${users.length})`,
                users.map(u => `${page.ref('empires', 'empire', u.id)} - ${escapeMd(u.role)}`)));
        }

        const rest = page.remainingFields(t, handled);
        if (rest) out.push(rest);
        return out.filter(Boolean).join('\n\n');
    },
};
