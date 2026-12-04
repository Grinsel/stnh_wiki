// Area module: archaeological sites (search_index m="anomalies", t="archaeology").
//
// Mirrors js/pages/exploration.js (tab "archaeology"): list card (description,
// number of stages) and buildArchaeologyDetailHtml (description, ID / file, Stats:
// stages; Stages list). The stage list here also names each stage's event and
// difficulty, plus the remaining site data (weight, visibility, who may excavate,
// what happens on a failed roll).
import {
    ui, loc, kv, scalar, humanSection, weightSection, listSection, eventWithFollowUps,
    uniq, isEmpty, escapeMd, code, bullets, paragraphs,
    displayName, nameNote, isPlaceholderText, collectKey,
} from './_empire_shared.mjs';

let relationships = null;
let siteEvents = null;   // cross_references.archaeology_events

export default {
    area: 'archaeology',
    title: 'Archaeological sites',
    typeLabel: 'Archaeological site',
    description: 'All archaeological sites: their excavation stages (chapters) with difficulty and the event each stage fires, where they can appear and who may excavate them.',
    indexNote: 'Sorted by name. Each line: name, ID, number of stages.',
    covers: [['anomalies', 'archaeology']],
    locModules: ['anomalies'],

    async load(ctx) {
        const sites = ctx.readJson('assets/archaeology.json');
        relationships = ctx.readJson('assets/relationships.json');
        siteEvents = (ctx.readJson('assets/cross_references.json').archaeology_events) || {};
        return sites.map(s => {
            const { name, rawName } = displayName(ctx, ctx.I18n.t(s.name_key) || ctx.I18n.t(s.desc), s.id);
            const bits = [];
            if (s.stages_count !== null && s.stages_count !== undefined) bits.push(`${s.stages_count} ${ui(ctx, 'ui.card.stages')}`);
            return {
                m: 'anomalies', t: 'archaeology', id: s.id,
                name,
                rawName,
                group: [],
                sortKey: [name, s.id],
                summary: bits.join(', '),
                humanUrl: `exploration.html?tab=archaeology&select=${encodeURIComponent(s.id)}`,
                data: s,
            };
        });
    },

    render(item, page) {
        const s = item.data;
        const ctx = page.ctx;
        const out = [nameNote(item)];
        const handled = new Set(['id', 'name_key', 'source_file']);
        const use = (...k) => k.forEach(x => handled.add(x));

        // --- Description ---
        use('desc');
        const descRaw = loc(ctx, s.desc);
        const desc = isPlaceholderText(descRaw) ? '' : descRaw;
        if (desc) out.push(`## ${escapeMd(ui(ctx, 'ui.detail.description'))}\n\n${paragraphs(desc)}`);
        else if (s.desc) out.push(`## ${escapeMd(ui(ctx, 'ui.detail.description'))}\n\nNo text found for the localisation key ${code(s.desc)}.`);

        // --- Stats ---
        use('stages_count', 'max_instances', 'picture');
        const st = [];
        if (s.stages_count !== null && s.stages_count !== undefined) st.push(kv(ui(ctx, 'ui.detail.stages'), scalar(s.stages_count)));
        let maxBlock = null;
        if (typeof s.max_instances === 'number') st.push(kv('Max instances', `${scalar(s.max_instances)} (how many of these sites can exist at once)`));
        else if (!isEmpty(s.max_instances)) { st.push(kv('Max instances', 'conditional, see below')); maxBlock = s.max_instances; }
        else st.push(kv('Max instances', 'not limited in the data'));
        if (s.picture) st.push(kv('Picture', code(s.picture)));
        st.push(kv(ui(ctx, 'ui.meta.file'), code(s.source_file || '')));
        out.push(`## ${escapeMd(ui(ctx, 'ui.detail.stats'))}\n\n${bullets(st)}`);
        if (maxBlock) out.push(humanSection(page, 'Max instances', maxBlock, 'max_instances'));

        // --- Stages ---
        use('stages');
        const stages = Array.isArray(s.stages) ? s.stages : [];
        if (stages.length) {
            const lines = stages.map((stg, i) => {
                const bits = [];
                if (stg.difficulty !== undefined) bits.push(`difficulty ${escapeMd(String(stg.difficulty))}`);
                if (stg.icon) bits.push(`icon ${code(stg.icon)}`);
                const extraKeys = Object.keys(stg).filter(k => !['difficulty', 'icon', 'event'].includes(k)).sort();
                for (const k of extraKeys) bits.push(`${escapeMd(k)}: ${escapeMd(JSON.stringify(stg[k]))}`);
                const info = bits.length ? ` (${bits.join(', ')})` : '';
                const ev = stg.event ? eventWithFollowUps(page, relationships, stg.event, 'event ', info) : `no event${info}`;
                return `${escapeMd(ui(ctx, 'ui.card.stage'))} ${i + 1}: ${ev}`;
            });
            out.push(listSection(`${ui(ctx, 'ui.detail.stages')} (${stages.length})`, lines,
                'Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":'));
        }

        // Other events the cross-reference index links to this site.
        const known = new Set(stages.map(x => x.event).filter(Boolean));
        const extra = uniq((siteEvents[s.id] || []).flatMap(e => (typeof e === 'string' ? [e] : collectKey(e, 'anomaly_event')))).filter(id => !known.has(id));
        if (extra.length) out.push(listSection('Other linked events', extra.map(id => eventWithFollowUps(page, relationships, id)), 'The cross-reference index also links these events to this site:'));

        // --- Remaining site blocks ---
        use('weight', 'visible', 'allow', 'on_roll_failed');
        out.push(weightSection(page, 'Weight (how likely the site is to spawn)', s.weight, 'weight'));
        out.push(humanSection(page, 'Visible (who can see the site)', s.visible, 'visible'));
        out.push(humanSection(page, 'Allow (who may excavate)', s.allow, 'allow'));
        out.push(humanSection(page, 'On roll failed (what happens on a failed excavation roll)', s.on_roll_failed, 'on_roll_failed'));

        use('set_flags');
        if (s.set_flags && s.set_flags.length) out.push(listSection('Flags set', s.set_flags.map(f => code(f))));

        const rest = page.remainingFields(s, handled);
        if (rest) out.push(rest);
        return out.filter(Boolean).join('\n\n');
    },
};
