// Area module: traditions (search_index m="governments", t="tradition").
//
// Mirrors governments.html, tab "Traditions" (js/pages/governments.js): the
// tradition trees (renderTraditionTrees: tree label from the adopt entry,
// adopt button, node levels from has_tradition dependencies via computeLevels,
// finish button) and the overlay of one tradition (buildTraditionOverlayHtml:
// description, modifiers, prerequisites, requirements, on enabled, tradition
// swaps, id/tree/role/file).
import {
    loadGovernance, baseSpec, descriptionSection, blockSection, techSection, crossRefSections,
    propsSection, join, escapeMd, code, bullets, govRef,
} from './_governance_shared.mjs';

const ROLE_ORDER = { adopt: 0, node: 1, finish: 2 };
const ROLE_LABEL = { adopt: 'Adoption bonus', node: 'Tradition', finish: 'Completion bonus' };

let trees = null;   // tree name -> { name, label, adopt, finish, nodes, levels: [[node]], levelOf: Map(id->n), deps: Map(id->[ids]) }
let treeOf = null;  // tradition id -> tree

/** Copy of computeLevels() in js/pages/governments.js (closure there, not importable). */
function computeLevels(nodes, deps) {
    const hasEdges = nodes.some(n => deps.get(n.id).length > 0);
    if (!hasEdges && nodes.length === 5) return [nodes.slice(0, 2), [nodes[2]], nodes.slice(3, 5)];
    const levels = [];
    const placed = new Set();
    let remaining = [...nodes];
    while (remaining.length > 0) {
        const level = [];
        const next = [];
        for (const node of remaining) {
            if (deps.get(node.id).every(d => placed.has(d))) level.push(node);
            else next.push(node);
        }
        if (level.length === 0) { levels.push(remaining); break; }
        levels.push(level);
        for (const n of level) placed.add(n.id);
        remaining = next;
    }
    return levels;
}

function buildTrees(ctx, list) {
    trees = new Map();
    treeOf = new Map();
    for (const t of list) {
        if (!trees.has(t.tree)) trees.set(t.tree, { name: t.tree, adopt: null, finish: null, nodes: [] });
        const e = trees.get(t.tree);
        if (t.role === 'adopt') e.adopt = t;
        else if (t.role === 'finish') e.finish = t;
        else e.nodes.push(t);
        treeOf.set(t.id, e);
    }
    for (const tree of trees.values()) {
        const ids = new Set(tree.nodes.map(n => n.id));
        tree.deps = new Map();
        for (const n of tree.nodes) {
            const d = [];
            if (Array.isArray(n.possible)) {
                for (const cond of n.possible) {
                    const depId = cond && (cond.has_tradition || cond.has_active_tradition);
                    if (depId && ids.has(depId)) d.push(depId);
                }
            }
            tree.deps.set(n.id, d);
        }
        tree.levels = computeLevels(tree.nodes, tree.deps);
        tree.levelOf = new Map();
        tree.levels.forEach((lv, i) => lv.forEach(n => tree.levelOf.set(n.id, i + 1)));
        // Tree label exactly like renderTraditionTrees().
        const labelKey = tree.adopt ? tree.adopt.name_key : tree.name;
        let label = ctx.I18n.t(labelKey) || tree.name;
        if (label === labelKey) label = String(tree.name).replace(/_/g, ' ');
        tree.label = label;
    }
    // Two trees can share a label (e.g. two "Versatility Traditions"); the page shows two
    // blocks with the same name. Here the tree id is appended so the index groups stay apart.
    const byLabel = new Map();
    for (const tree of trees.values()) byLabel.set(tree.label, (byLabel.get(tree.label) || 0) + 1);
    for (const tree of trees.values()) tree.groupLabel = byLabel.get(tree.label) > 1 ? `${tree.label} (${tree.name})` : tree.label;
}

function position(tree, t) {
    if (t.role === 'adopt') return 'adoption bonus';
    if (t.role === 'finish') return 'completion bonus';
    return `level ${tree.levelOf.get(t.id)} of ${tree.levels.length}`;
}

export default {
    area: 'traditions',
    title: 'Traditions',
    typeLabel: 'Tradition',
    description: 'Tradition trees: adoption bonus, the traditions of each tree with their unlock order, completion bonus, effects and requirements.',
    indexNote: 'Grouped by tradition tree (tree name = name of its adoption entry). Within a tree: adoption bonus, traditions by level (as drawn on the interactive page), completion bonus.',
    covers: [['governments', 'tradition']],
    locModules: ['governments'],

    async load(ctx) {
        const st = loadGovernance(ctx);
        const list = st.raw.tradition;
        buildTrees(ctx, list);
        const idx = new Map(list.map((t, i) => [t.id, i]));
        return list.map(t => {
            const spec = baseSpec('tradition', t);
            const tree = treeOf.get(t.id);
            spec.group = [tree.groupLabel];
            spec.sortKey = [ROLE_ORDER[t.role] ?? 1, t.role === 'node' ? tree.levelOf.get(t.id) : 0, idx.get(t.id)];
            spec.summary = position(tree, t);
            return spec;
        });
    },

    render(item, page) {
        const t = item.data;
        const ctx = page.ctx;
        const tree = treeOf.get(t.id);
        const handled = new Set(['id', 'name_key', 'icon', 'tree', 'role', 'source_file', 'modifier', 'required_technologies',
            'possible', 'tradition_swap', 'ai_weight', 'on_enabled']);
        const ref = (id) => govRef(page, 'tradition', id);

        const props = [
            `**Tree:** ${escapeMd(tree.label)} (${code(t.tree)})`,
            `**Role:** ${escapeMd(ROLE_LABEL[t.role] || t.role)} (${code(t.role)})`,
            `**Position:** ${escapeMd(position(tree, t))}`,
            `**File:** ${code(t.source_file)}`,
        ];
        if (t.icon) props.push(`**Icon:** ${code(t.icon)}`);

        // Tree context (the drawn tree with arrows).
        const treeParts = [];
        if (t.role === 'node') {
            const deps = tree.deps.get(t.id) || [];
            treeParts.push(deps.length
                ? `Unlocks after (arrows into this tradition):\n\n${bullets(deps.map(ref))}`
                : 'No predecessor inside the tree (first row).');
            const kids = tree.nodes.filter(n => (tree.deps.get(n.id) || []).includes(t.id)).map(n => n.id);
            if (kids.length) treeParts.push(`Leads to (arrows out of this tradition):\n\n${bullets(kids.map(ref))}`);
        }
        const whole = [];
        if (tree.adopt) whole.push(`Adoption bonus: ${ref(tree.adopt.id)}`);
        tree.levels.forEach((lv, i) => {
            for (const n of lv) {
                const d = tree.deps.get(n.id) || [];
                const after = d.length ? ` - after ${d.map(id => escapeMd(page.nameOf('governments', 'tradition', id))).join(', ')}` : '';
                whole.push(`Level ${i + 1}: ${ref(n.id)}${after}`);
            }
        });
        if (tree.finish) whole.push(`Completion bonus: ${ref(tree.finish.id)}`);
        treeParts.push(`The whole tree:\n\n${bullets(whole)}`);

        return join([
            propsSection(props),
            descriptionSection(ctx, t),
            blockSection(page, 'Modifiers', t.modifier, 'Modifiers', 'Effects of this tradition:'),
            techSection(page, 'Prerequisites', t.required_technologies, 'Technologies that must be researched first:'),
            blockSection(page, 'Requirements', t.possible, 'Requirements', 'Conditions to adopt this tradition (possible):'),
            blockSection(page, 'On enabled', t.on_enabled, 'On Enabled', 'Happens when adopted:'),
            blockSection(page, 'Tradition swaps', t.tradition_swap, 'Tradition Swaps',
                'Replacement versions of this tradition for empires matching the trigger:'),
            `## Tradition tree: ${escapeMd(tree.label)}\n\n${treeParts.join('\n\n')}`,
            blockSection(page, 'AI weight', t.ai_weight, 'ai_weight',
                'How strongly the AI prefers this tradition (not shown on the interactive page):'),
            crossRefSections(page, 'tradition', t.id),
            page.remainingFields(t, handled),
        ]);
    },
};
