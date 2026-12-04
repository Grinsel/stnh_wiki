// Area module: megastructures (search_index m="megastructures", t="megastructure").
//
// Rendered on economy.html by js/pages/economy-hub.js (tab "megastructures"):
// list card (3D badge, build time, tech count; vanilla-only entries hidden behind
// "Show unused"), detail panel (ID / file, Stats: build time, entity, upgrade from,
// sensor range; Prerequisites; dualView blocks Resources, Modifiers, Potential,
// Possible, Active Effect, On Build Complete; 3D model factions).
import {
    ui, loc, firstLoc, kv, scalar, namedId, humanSection, descriptionSection, listSection,
    collectKey, uniq, cmpStr, isEmpty, escapeMd, code, bullets, formatInt,
    displayName, nameNote,
} from './_empire_shared.mjs';

const GROUP_STNH = 'STNH megastructures';
const GROUP_VANILLA = 'Vanilla megastructures (hidden by default on the wiki page)';

let byId = null;
let seriesOf = null;      // id -> series stem
let series = null;        // stem -> [ids]
let upgradedFrom = null;  // target id -> [source ids] (from upgrade_megastructure_to effects)

// Same test as megaIsStnh() in js/pages/economy-hub.js.
function isStnh(m) {
    return String(m.source_file || '').startsWith('STH_');
}

function seriesStem(id) {
    const m = /^(.*)_(\d+)$/.exec(id);
    return m ? m[1] : null;
}

function buildTimeText(bt) {
    if (typeof bt === 'number') return `${formatInt(bt)} days`;
    return null;
}

export default {
    area: 'megastructures',
    title: 'Megastructures',
    typeLabel: 'Megastructure',
    description: 'All megastructures and their construction stages: build time, costs and upkeep, technology prerequisites, build conditions, effects and what completing a stage does.',
    indexNote: 'Grouped into STNH megastructures (shown on the wiki page by default) and vanilla ones (shown only with "Show unused"); sorted by name. Each line: name, ID, build time, 3D model, number of required technologies.',
    covers: [['megastructures', 'megastructure']],
    // Same loc modules as economy-hub.js (setLanguageForModule buildings + economy, megastructures, governments).
    locModules: ['buildings', 'economy', 'megastructures', 'governments'],

    async load(ctx) {
        const megas = ctx.readJson('assets/megastructures.json');
        byId = new Map(megas.map(m => [m.id, m]));
        seriesOf = new Map();
        series = new Map();
        for (const m of megas) {
            const s = seriesStem(m.id);
            if (!s) continue;
            seriesOf.set(m.id, s);
            if (!series.has(s)) series.set(s, []);
            series.get(s).push(m.id);
        }
        upgradedFrom = new Map();
        for (const m of megas) {
            const targets = uniq([
                ...collectKey(m.on_build_complete, 'upgrade_megastructure_to'),
                ...collectKey(m.active_effect, 'upgrade_megastructure_to'),
            ]);
            for (const tgt of targets) {
                if (!upgradedFrom.has(tgt)) upgradedFrom.set(tgt, []);
                upgradedFrom.get(tgt).push(m.id);
            }
        }
        return megas.map(m => {
            const { name, rawName } = displayName(ctx, ctx.I18n.t(m.name_key), m.id);
            const bits = [];
            const bt = buildTimeText(m.build_time);
            if (bt) bits.push(`build ${bt}`);
            if (m.has_model) bits.push('3D model');
            if (m.prerequisites && m.prerequisites.length) bits.push(`${m.prerequisites.length} tech`);
            return {
                m: 'megastructures', t: 'megastructure', id: m.id,
                name,
                rawName,
                group: [isStnh(m) ? GROUP_STNH : GROUP_VANILLA],
                sortKey: [name, m.id],
                summary: bits.join(', '),
                humanUrl: `economy.html?tab=megastructures&select=${encodeURIComponent(m.id)}`,
                data: m,
            };
        });
    },

    render(item, page) {
        const m = item.data;
        const ctx = page.ctx;
        const out = [nameNote(item)];
        const handled = new Set(['id', 'name_key', 'source_file']);
        const use = (...k) => k.forEach(x => handled.add(x));
        const megaRef = (id) => page.ref('megastructures', 'megastructure', id, byId.has(id) ? undefined : (loc(ctx, id) || undefined));

        // --- Description (localisation <key>_DESC / _desc; not shown in the panel, game text) ---
        const d = firstLoc(ctx, [m.name_key + '_DESC', m.name_key + '_desc']);
        if (d) out.push(descriptionSection(ctx, ui(ctx, 'ui.detail.description'), d.text));

        // --- Stats ---
        use('build_time', 'entity', 'construction_entity', 'upgrade_from', 'sensor_range', 'portrait');
        const st = [];
        st.push(kv('Origin', isStnh(m) ? 'STNH (shown on the wiki page by default)' : 'Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)'));
        if (typeof m.build_time === 'number') st.push(kv(ui(ctx, 'ui.meta.build_time'), `${scalar(m.build_time)} days`));
        else if (isEmpty(m.build_time)) st.push(kv(ui(ctx, 'ui.meta.build_time'), 'none set (not built directly)'));
        if (m.entity) st.push(kv(ui(ctx, 'ui.meta.entity'), code(m.entity)));
        if (m.construction_entity) st.push(kv('Construction entity', code(m.construction_entity)));
        st.push(kv(ui(ctx, 'ui.meta.upgrade_from'), isEmpty(m.upgrade_from) ? 'none in the data' : (typeof m.upgrade_from === 'string' ? megaRef(m.upgrade_from) : 'see below')));
        if (!isEmpty(m.sensor_range)) st.push(kv(ui(ctx, 'ui.meta.sensor_range'), typeof m.sensor_range === 'object' ? 'see below' : scalar(m.sensor_range)));
        if (m.portrait) st.push(kv('Portrait', code(m.portrait)));
        st.push(kv(ui(ctx, 'ui.meta.file'), code(m.source_file || '')));
        out.push(`## ${escapeMd(ui(ctx, 'ui.detail.stats'))}\n\n${bullets(st)}`);
        if (typeof m.build_time === 'object' && !isEmpty(m.build_time)) out.push(humanSection(page, ui(ctx, 'ui.meta.build_time'), m.build_time, 'build_time'));
        if (m.upgrade_from && typeof m.upgrade_from === 'object') out.push(humanSection(page, ui(ctx, 'ui.meta.upgrade_from'), m.upgrade_from, 'upgrade_from'));
        if (m.sensor_range && typeof m.sensor_range === 'object') out.push(humanSection(page, ui(ctx, 'ui.meta.sensor_range'), m.sensor_range, 'sensor_range'));

        // --- Prerequisites ---
        use('prerequisites');
        const pre = m.prerequisites || [];
        out.push(pre.length
            ? listSection(`${ui(ctx, 'ui.detail.prerequisites')} (${pre.length})`, pre.map(id => page.ref('tech', 'technology', id)), 'Technologies required:')
            : `## ${escapeMd(ui(ctx, 'ui.detail.prerequisites'))}\n\nNo technology prerequisites in the data.`);

        // --- dualView blocks, in the order of buildItemDetailHtml() ---
        use('resources', 'modifier', 'potential', 'possible', 'active_effect', 'on_build_complete');
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.resources')} (cost, upkeep, production)`, m.resources, ui(ctx, 'ui.detail.resources')));
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.modifiers')} (effects while it exists)`, m.modifier, ui(ctx, 'ui.detail.modifiers')));
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.potential')} (when it appears as an option)`, m.potential, ui(ctx, 'ui.detail.potential')));
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.possible')} (conditions to build)`, m.possible, ui(ctx, 'ui.detail.possible')));
        out.push(humanSection(page, ui(ctx, 'ui.detail.active_effect'), m.active_effect, ui(ctx, 'ui.detail.active_effect')));
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.on_build_complete')} (what happens when finished)`, m.on_build_complete, ui(ctx, 'ui.detail.on_build_complete')));

        // --- Upgrade chain ---
        const chain = [];
        const upTo = uniq([...collectKey(m.on_build_complete, 'upgrade_megastructure_to'), ...collectKey(m.active_effect, 'upgrade_megastructure_to')]);
        if (upTo.length) chain.push(`Its completion effects upgrade a megastructure to: ${upTo.map(megaRef).join(', ')}`);
        const from = (upgradedFrom.get(m.id) || []).filter(x => x !== m.id).sort(cmpStr);
        if (from.length) chain.push(`Created by the completion effects of: ${from.map(megaRef).join(', ')}`);
        const stem = seriesOf.get(m.id);
        const sibs = stem ? series.get(stem).filter(x => x !== m.id) : [];
        if (sibs.length) {
            const num = (id) => Number(/_(\d+)$/.exec(id)[1]);
            const all = series.get(stem).slice().sort((a, b) => num(a) - num(b) || cmpStr(a, b));
            chain.push(`Same series (\`${stem}_N\`, usually the construction stages in order): ${all.map(id => (id === m.id ? `**this entry** (${code(id)})` : megaRef(id))).join(' -> ')}`);
        }
        if (chain.length) {
            const intro = isEmpty(m.upgrade_from)
                ? 'The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:'
                : 'Further relations read from the IDs and effects in the data:';
            out.push(listSection('Upgrade chain and stages', chain, intro));
        }

        // --- 3D model ---
        use('has_model', 'model_factions');
        if (m.has_model && m.model_factions && m.model_factions.length) {
            out.push(listSection(ui(ctx, 'ui.detail.3d_model'), m.model_factions.map(f => code(f)), 'The wiki page has a 3D model viewer for this megastructure, with these faction variants:'));
        }

        // --- Flags ---
        use('set_flags');
        if (m.set_flags && m.set_flags.length) out.push(listSection('Flags set', m.set_flags.map(f => code(f)), 'Flags that this megastructure\'s scripts set (useful to find events that check them):'));

        const rest = page.remainingFields(m, handled);
        if (rest) out.push(rest);
        return out.filter(Boolean).join('\n\n');
    },
};
