// Area module: policies (search_index m="governments", t="policy").
//
// Mirrors governments.html, tab "Policies" (js/pages/governments.js): list row
// (name, id, "<n> options"), detail panel (file, description, potential, and
// every option card: option name, policy flags, modifiers). Each option's
// potential, AI weight and description (not shown on the page) follow its
// modifiers, so every option is complete on the policy's page.
import {
    loadGovernance, baseSpec, descriptionSection, blockSection, crossRefSections, propsSection,
    join, escapeMd, code, paragraphs,
} from './_governance_shared.mjs';

function optionName(ctx, opt) {
    return ctx.I18n.t(opt.name) || opt.name;
}

export default {
    area: 'policies',
    title: 'Policies',
    typeLabel: 'Policy',
    description: 'Empire policies with all their options: each option\'s effects, flags, conditions and AI preference.',
    indexNote: 'Sorted by name. Each line: name, ID, number of options and their names.',
    covers: [['governments', 'policy']],
    locModules: ['governments'],

    async load(ctx) {
        const st = loadGovernance(ctx);
        return st.raw.policy.map(x => {
            const spec = baseSpec('policy', x);
            const opts = Array.isArray(x.options) ? x.options : [];
            let s = `${opts.length} options`;
            const names = opts.map(o => optionName(ctx, o));
            const list = names.join(', ');
            if (list && list.length <= 160) s += `: ${list}`;
            spec.summary = s;
            return spec;
        });
    },

    render(item, page) {
        const x = item.data;
        const ctx = page.ctx;
        const handled = new Set(['id', 'name_key', 'icon', 'source_file', 'potential', 'allow', 'options']);
        const opts = Array.isArray(x.options) ? x.options : [];
        const props = [
            `**Options:** ${opts.length}`,
            `**File:** ${code(x.source_file)}`,
        ];
        if (x.icon) props.push(`**Icon:** ${code(x.icon)}`);
        if (x.name_key && x.name_key !== x.id) props.push(`**Name key:** ${code(x.name_key)}`);

        const optParts = opts.map((o, i) => {
            const nm = optionName(ctx, o);
            const oh = new Set(['name', 'icon', 'policy_flags', 'modifier', 'potential', 'ai_weight']);
            const lines = [`- **Option ID:** ${code(o.name)}`];
            const flags = Array.isArray(o.policy_flags) ? o.policy_flags : [];
            if (flags.length) lines.push(`- **Policy flags:** ${flags.map(code).join(', ')}`);
            if (o.icon) lines.push(`- **Icon:** ${code(o.icon)}`);
            const parts = [`### Option ${i + 1}: ${escapeMd(nm)}`, lines.join('\n')];
            const dk = `${o.name}_desc`;
            const d = ctx.I18n.t(dk);
            if (d && d !== dk) parts.push(`Description (not shown on the interactive page):\n\n${paragraphs(d)}`);
            const mods = blockSection(page, `Modifiers of ${nm}`, o.modifier, 'Modifiers', 'Effects while this option is active:', 4);
            parts.push(mods || 'No modifiers listed.');
            parts.push(blockSection(page, `Potential of ${nm}`, o.potential, 'Potential',
                'Conditions for this option to be available (potential; not shown on the interactive page):', 4));
            parts.push(blockSection(page, `AI weight of ${nm}`, o.ai_weight, 'ai_weight',
                'How strongly the AI prefers this option (not shown on the interactive page):', 4));
            parts.push(page.remainingFields(o, oh, { level: 4, prefix: `${nm}: ` }));
            return join(parts);
        });

        return join([
            propsSection(props),
            descriptionSection(ctx, x),
            blockSection(page, 'Potential', x.potential, 'Potential', 'Conditions for this policy to exist for an empire (potential):'),
            blockSection(page, 'Allow', x.allow, 'allow',
                'Conditions to change this policy (allow; not shown on the interactive page):'),
            opts.length ? `## Options (${opts.length})\n\nExactly one option of a policy is active at a time.\n\n${optParts.join('\n\n')}` : '## Options\n\nNone listed.',
            crossRefSections(page, 'policy', x.id),
            page.remainingFields(x, handled),
        ]);
    },
};
