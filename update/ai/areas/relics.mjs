// Area module: relics (search_index m="megastructures", t="relic").
//
// Rendered on economy.html by js/pages/economy-hub.js (tab "relics"): a tile grid
// (icon + name) and an overlay (buildRelicOverlayHtml): Stats (activation duration,
// score), dualView blocks Resources, Modifiers (passive effect), Active Effect
// (triggered effect), Possible, On Build Complete, footer ID / file.
import {
    ui, firstLoc, kv, scalar, humanSection, weightSection, descriptionSection, listSection,
    isEmpty, escapeMd, code, bullets,
    displayName, nameNote,
} from './_empire_shared.mjs';

/** Days of the relic_activation_cooldown modifier applied by the active effect, if any. */
function cooldownDays(block) {
    let found = null;
    const walk = (b) => {
        if (found !== null) return;
        if (Array.isArray(b)) { for (const x of b) walk(x); return; }
        if (!b || typeof b !== 'object') return;
        for (const [k, v] of Object.entries(b)) {
            if (k === 'add_modifier' && Array.isArray(v)) {
                let isCd = false, days = null;
                for (const s of v) {
                    if (s && s.modifier === 'relic_activation_cooldown') isCd = true;
                    if (s && s.days !== undefined) days = s.days;
                }
                if (isCd && days !== null) { found = days; return; }
            }
            walk(v);
        }
    };
    walk(block);
    return found;
}

export default {
    area: 'relics',
    title: 'Relics',
    typeLabel: 'Relic',
    description: 'All relics: passive effects (modifiers), the triggered effect when activated, activation cost, cooldown, score and conditions.',
    indexNote: 'Sorted by name. Each line: name, ID, score, activation cooldown (from the active effect), cost.',
    covers: [['megastructures', 'relic']],
    // Same loc modules as economy-hub.js.
    locModules: ['buildings', 'economy', 'megastructures', 'governments'],

    async load(ctx) {
        const relics = ctx.readJson('assets/relics.json');
        return relics.map(r => {
            const { name, rawName } = displayName(ctx, ctx.I18n.t(r.name_key), r.id);
            const bits = [];
            if (r.score) bits.push(`score ${r.score}`);
            const cd = cooldownDays(r.active_effect);
            if (cd !== null) bits.push(`cooldown ${cd} days`);
            const cost = r.resources && r.resources.cost;
            if (cost && typeof cost === 'object' && !Array.isArray(cost)) {
                const c = Object.keys(cost).sort().map(k => `${cost[k]} ${k}`).join(' + ');
                if (c) bits.push(`activation cost ${c}`);
            }
            return {
                m: 'megastructures', t: 'relic', id: r.id,
                name,
                rawName,
                group: [],
                sortKey: [name, r.id],
                summary: bits.join(', '),
                humanUrl: `economy.html?tab=relics&select=${encodeURIComponent(r.id)}`,
                data: r,
            };
        });
    },

    render(item, page) {
        const r = item.data;
        const ctx = page.ctx;
        const out = [nameNote(item)];
        const handled = new Set(['id', 'name_key', 'source_file']);
        const use = (...k) => k.forEach(x => handled.add(x));

        // --- Description (localisation <key>_desc; game text, not shown in the overlay) ---
        const d = firstLoc(ctx, [r.name_key + '_desc', r.name_key + '_DESC']);
        if (d) out.push(descriptionSection(ctx, ui(ctx, 'ui.detail.description'), d.text));

        // --- Stats ---
        use('activation_duration', 'score', 'icon', 'portrait');
        const st = [];
        if (r.activation_duration !== undefined && r.activation_duration !== null && r.activation_duration !== '') st.push(kv(ui(ctx, 'ui.meta.activation_duration'), scalar(r.activation_duration)));
        const cd = cooldownDays(r.active_effect);
        if (cd !== null) st.push(kv('Cooldown after activation', `${scalar(cd)} days (the active effect applies the modifier ${code('relic_activation_cooldown')} for this long)`));
        if (r.score !== undefined && r.score !== null && r.score !== '') st.push(kv(ui(ctx, 'ui.meta.score'), `${scalar(r.score)} (victory score)`));
        if (r.icon) st.push(kv('Icon', code(r.icon)));
        if (r.portrait) st.push(kv('Portrait', code(r.portrait)));
        st.push(kv(ui(ctx, 'ui.meta.file'), code(r.source_file || '')));
        out.push(`## ${escapeMd(ui(ctx, 'ui.detail.stats'))}\n\n${bullets(st)}`);

        // --- Overlay blocks: left column then right column ---
        use('resources', 'modifier', 'active_effect', 'possible', 'on_build_complete', 'ai_weight');
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.resources')} (activation cost and production)`, r.resources, ui(ctx, 'ui.detail.resources')));
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.modifiers')} (passive effect while owned)`, r.modifier, ui(ctx, 'ui.detail.modifiers')));
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.active_effect')} (triggered effect when activated)`, r.active_effect, ui(ctx, 'ui.detail.active_effect')));
        out.push(humanSection(page, `${ui(ctx, 'ui.detail.possible')} (conditions to activate)`, r.possible, ui(ctx, 'ui.detail.possible')));
        out.push(humanSection(page, ui(ctx, 'ui.detail.on_build_complete'), r.on_build_complete, ui(ctx, 'ui.detail.on_build_complete')));
        out.push(weightSection(page, 'AI weight (how much the AI wants to activate it)', r.ai_weight, 'ai_weight'));

        use('set_flags');
        if (r.set_flags && r.set_flags.length) out.push(listSection('Flags set', r.set_flags.map(f => code(f))));

        const rest = page.remainingFields(r, handled);
        if (rest) out.push(rest);
        return out.filter(Boolean).join('\n\n');
    },
};
