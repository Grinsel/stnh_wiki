// Area module: anomalies (search_index m="anomalies", t="anomaly").
//
// Mirrors js/pages/exploration.js (tab "anomalies"): list card (description, level,
// "Unique", number of outcomes) and buildAnomalyDetailHtml (description, ID / file,
// Stats: level, max once; Success Outcomes as event links with weight; dualView
// blocks Spawn Chance, On Spawn, Modifier). Outcome events also show their direct
// follow-up events from assets/relationships.json.
import {
    ui, loc, kv, scalar, humanSection, weightSection, listSection, eventWithFollowUps,
    uniq, isEmpty, escapeMd, code, bullets, paragraphs,
    displayName, nameNote, isPlaceholderText, collectKey,
} from './_empire_shared.mjs';

let relationships = null;
let anomalyEvents = null;   // cross_references.anomaly_events

function outcomes(a) {
    return Array.isArray(a.on_success) ? a.on_success.filter(o => o && o.event) : [];
}

/**
 * An outcome's "event" is either an event id or a block
 * [{ modifier: [...] }, { anomaly_event: <id> }, ...] whose non-event entries
 * change the outcome's weight. Returns { ids, weightBlock }.
 */
function parseOutcomeEvent(ev) {
    if (typeof ev === 'string' || typeof ev === 'number') return { ids: [String(ev)], weightBlock: [] };
    const items = Array.isArray(ev) ? ev : [ev];
    const ids = uniq(collectKey(items, 'anomaly_event'));
    const weightBlock = items.filter(i => !(i && typeof i === 'object' && 'anomaly_event' in i));
    return { ids, weightBlock };
}

/** Event ids referenced by a cross-reference entry (plain id or such a block). */
function refIds(entry) {
    return parseOutcomeEvent(entry).ids;
}

export default {
    area: 'anomalies',
    title: 'Anomalies',
    typeLabel: 'Anomaly',
    description: 'All anomalies that science ships can find: level (difficulty), where and how often they spawn, and the outcome events they lead to.',
    indexNote: 'Grouped by anomaly level (difficulty, the level filter on the wiki page); sorted by name. Each line: name, ID, level, number of outcomes, unique.',
    covers: [['anomalies', 'anomaly']],
    locModules: ['anomalies'],

    async load(ctx) {
        const anomalies = ctx.readJson('assets/anomalies.json');
        relationships = ctx.readJson('assets/relationships.json');
        anomalyEvents = (ctx.readJson('assets/cross_references.json').anomaly_events) || {};
        return anomalies.map(a => {
            const { name, rawName } = displayName(ctx, ctx.I18n.t(a.name_key) || ctx.I18n.t(a.desc), a.id);
            const bits = [];
            if (a.level !== null && a.level !== undefined) bits.push(`level ${a.level}`);
            const n = outcomes(a).length;
            if (Array.isArray(a.on_success)) bits.push(`${n} ${ui(ctx, 'ui.card.outcomes')}`);
            if (a.max_once) bits.push(ui(ctx, 'ui.badge.unique').toLowerCase());
            return {
                m: 'anomalies', t: 'anomaly', id: a.id,
                name,
                rawName,
                group: [a.level !== null && a.level !== undefined ? `Level ${a.level}` : 'No level'],
                sortKey: [name, a.id],
                summary: bits.join(', '),
                humanUrl: `exploration.html?tab=anomalies&select=${encodeURIComponent(a.id)}`,
                data: a,
            };
        });
    },

    render(item, page) {
        const a = item.data;
        const ctx = page.ctx;
        const out = [nameNote(item)];
        const handled = new Set(['id', 'name_key', 'source_file']);
        const use = (...k) => k.forEach(x => handled.add(x));

        // --- Description ---
        use('desc');
        const descRaw = loc(ctx, a.desc);
        const desc = isPlaceholderText(descRaw) ? '' : descRaw;
        if (desc) out.push(`## ${escapeMd(ui(ctx, 'ui.detail.description'))}\n\n${paragraphs(desc)}`);
        else if (a.desc) out.push(`## ${escapeMd(ui(ctx, 'ui.detail.description'))}\n\nNo text found for the localisation key ${code(a.desc)}.`);

        // --- Stats ---
        use('level', 'max_once', 'picture');
        const st = [];
        if (a.level !== null && a.level !== undefined) st.push(kv(ui(ctx, 'ui.meta.level'), `${scalar(a.level)} (difficulty level of the anomaly)`));
        st.push(kv(ui(ctx, 'ui.meta.max_once'), a.max_once ? 'Yes (unique: can only appear once per game)' : 'No'));
        if (a.picture) st.push(kv('Picture', code(a.picture)));
        st.push(kv(ui(ctx, 'ui.meta.file'), code(a.source_file || '')));
        out.push(`## ${escapeMd(ui(ctx, 'ui.detail.stats'))}\n\n${bullets(st)}`);

        // --- Success outcomes ---
        use('on_success');
        const outs = outcomes(a);
        const parsed = outs.map(o => ({ o, ...parseOutcomeEvent(o.event) }));
        const title = `${ui(ctx, 'ui.detail.success_outcomes')} (${outs.length})`;
        const intro = 'When the anomaly is researched successfully, one of these events fires (chosen by weight). Direct follow-up events are listed after "leads to":';
        const evLine = (ids, suffix) => (ids.length
            ? ids.map((id, i) => eventWithFollowUps(page, relationships, id, '', i === ids.length - 1 ? suffix : '')).join('; ')
            : `no event id found${suffix}`);
        if (outs.length && parsed.every(p => !p.weightBlock.length)) {
            // Fixed weights: the share of each outcome is exact.
            const total = outs.reduce((s, o) => s + (Number(o.weight) || 0), 0);
            const lines = parsed.map(({ o, ids }) => {
                const w = Number(o.weight);
                const share = total > 0 && Number.isFinite(w) ? ` = ${Math.round((w / total) * 1000) / 10}% of the total weight ${total}` : '';
                return evLine(ids, ` (weight: ${escapeMd(String(o.weight))}${share})`);
            });
            out.push(listSection(title, lines, intro));
        } else if (outs.length) {
            // Some outcomes change their weight by conditions: one subsection per outcome.
            const parts = parsed.map(({ o, ids, weightBlock }, i) => {
                let s = `### Outcome ${i + 1}\n\n${bullets([`Event: ${evLine(ids, '')}`, `Base weight: ${escapeMd(String(o.weight))}`])}`;
                const w = weightSection(page, 'Weight changes', weightBlock, 'weight', 4);
                if (w) s += `\n\n${w}`;
                return s;
            });
            out.push(`## ${escapeMd(title)}\n\n${intro.replace(' (chosen by weight)', ' (chosen by weight; some weights depend on conditions)')}\n\n${parts.join('\n\n')}`);
        } else if (!isEmpty(a.on_success)) {
            out.push(humanSection(page, ui(ctx, 'ui.detail.success_outcomes'), a.on_success, 'on_success'));
        } else {
            out.push(`## ${escapeMd(ui(ctx, 'ui.detail.success_outcomes'))}\n\nNone in the data.`);
        }

        // Other events the cross-reference index links to this anomaly.
        const known = new Set(parsed.flatMap(p => p.ids));
        const extra = uniq((anomalyEvents[a.id] || []).flatMap(refIds)).filter(id => !known.has(id));
        if (extra.length) out.push(listSection('Other linked events', extra.map(id => eventWithFollowUps(page, relationships, id)), 'The cross-reference index also links these events to this anomaly:'));

        // --- dualView blocks ---
        use('spawn_chance', 'on_spawn', 'modifier', 'on_fail', 'on_critical_fail');
        out.push(weightSection(page, `${ui(ctx, 'ui.detail.spawn_chance')} (where and how often it appears)`, a.spawn_chance, ui(ctx, 'ui.detail.spawn_chance')));
        out.push(humanSection(page, ui(ctx, 'ui.detail.on_spawn'), a.on_spawn, ui(ctx, 'ui.detail.on_spawn')));
        out.push(humanSection(page, ui(ctx, 'ui.detail.modifier'), a.modifier, ui(ctx, 'ui.detail.modifier')));
        out.push(humanSection(page, 'On fail', a.on_fail, 'on_fail'));
        out.push(humanSection(page, 'On critical fail', a.on_critical_fail, 'on_critical_fail'));

        use('set_flags');
        if (a.set_flags && a.set_flags.length) out.push(listSection('Flags set', a.set_flags.map(f => code(f))));

        const rest = page.remainingFields(a, handled);
        if (rest) out.push(rest);
        return out.filter(Boolean).join('\n\n');
    },
};
