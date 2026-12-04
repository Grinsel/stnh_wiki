// Loads the UNMODIFIED browser scripts (js/ui-strings.js, js/data.js, js/i18n.js,
// js/humanize.js) into a node:vm context with two tiny shims:
//   - document.createElement('div') with textContent -> innerHTML escaping,
//     the only DOM use in humanize.js (esc()) and shared-render.js (escapeHtml()).
//   - fetch(path) that serves repo-relative files from disk, so the real
//     DataManager/I18n code paths (setLanguageForModule, mergeModule) run as-is.
// Browser ES modules that only need `window.I18n` (e.g. js/tech/data.js) can be
// imported with importBrowserModule(); `window` then points at the vm global.
//
// Localisation: every page first loads its module files (setLanguageForModule +
// mergeModule) and then I18n.loadFullLocalisation(), which merges the FULL
// assets/localisation/english.json over them (full wins). setLocModules() reproduces
// exactly that end state. Only English is ever read: the per-module files under
// assets/localisation/en/ and the single full file english.json; every other language
// file is refused.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
import { REPO_ROOT, LANG, LANG_SHORT } from './config.mjs';

/** Classic browser scripts loaded into the context, in page order. */
const CLASSIC_SCRIPTS = ['js/ui-strings.js', 'js/data.js', 'js/i18n.js', 'js/humanize.js'];

/** Escape text exactly like the browser serialises a text node via innerHTML. */
function browserTextToHtml(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/ /g, '&nbsp;');
}

function makeDocumentShim() {
    return {
        createElement() {
            let text = '';
            return {
                set textContent(v) { text = v == null ? '' : String(v); },
                get textContent() { return text; },
                get innerHTML() { return browserTextToHtml(text); },
            };
        },
    };
}

const jsonCache = new Map();

/** Read a repo-relative JSON file (cached, parsed once per process). */
export function readRepoJson(relPath) {
    const rel = relPath.replace(/\\/g, '/');
    guardLocalisationPath(rel);
    if (jsonCache.has(rel)) return jsonCache.get(rel);
    const abs = path.join(REPO_ROOT, rel);
    const data = JSON.parse(fs.readFileSync(abs, 'utf8'));
    jsonCache.set(rel, data);
    return data;
}

/** The full English localisation file (what I18n.loadFullLocalisation() loads for English). */
export const FULL_LOC_PATH = `assets/localisation/${LANG}.json`;

/** Only English localisation may be read: en/<module>.json and the full english.json. */
function guardLocalisationPath(rel) {
    if (rel.startsWith('assets/localisation/') && !rel.startsWith(`assets/localisation/${LANG_SHORT}/`) && rel !== FULL_LOC_PATH) {
        throw new Error(`ai generator: refusing to read ${rel} (only assets/localisation/${LANG_SHORT}/ and ${FULL_LOC_PATH} are allowed)`);
    }
}

function makeFetchShim() {
    return async function fetch(url) {
        const rel = String(url).replace(/^\.?\//, '');
        const abs = path.resolve(REPO_ROOT, rel);
        if (!abs.startsWith(REPO_ROOT + path.sep)) throw new Error(`ai generator: fetch outside repo: ${url}`);
        let data;
        try {
            data = readRepoJson(rel);
        } catch (e) {
            if (e.code === 'ENOENT') return { ok: false, status: 404, json: async () => { throw e; } };
            throw e;
        }
        return { ok: true, status: 200, json: async () => data };
    };
}

/**
 * Create the browser runtime. Returns the live objects from the vm context:
 * { Humanize, I18n, DataManager, UI_STRINGS, window, setLocModules, importBrowserModule }.
 */
export async function createRuntime() {
    const sandbox = {
        console,
        document: makeDocumentShim(),
        fetch: makeFetchShim(),
    };
    const context = vm.createContext(sandbox);
    vm.runInContext('globalThis.window = globalThis;', context);
    for (const rel of CLASSIC_SCRIPTS) {
        const abs = path.join(REPO_ROOT, rel);
        const code = fs.readFileSync(abs, 'utf8');
        vm.runInContext(code, context, { filename: abs });
    }
    const api = vm.runInContext('({ Humanize, I18n, DataManager, UI_STRINGS })', context);
    const win = vm.runInContext('globalThis', context);

    /**
     * Put I18n into the same state a page has once it is fully loaded:
     * `I18n.setLanguageForModule('english', modules[0])`, `mergeModule` for the rest, then
     * `I18n.loadFullLocalisation()` (assets/localisation/english.json merged over the module
     * data; for keys in both, the full file wins, exactly as in the browser).
     * common.json is always included (setLanguageForModule loads it).
     */
    let currentList = null;
    async function setLocModules(modules) {
        const list = modules && modules.length ? modules : ['common'];
        // Same module list as the state I18n is already in: nothing to do (saves re-merging
        // the 252k keys of the full file for consecutive areas of one page).
        const key = list.join('\u0000');
        if (key === currentList) return;
        currentList = key;
        await api.I18n.setLanguageForModule(LANG, list[0]);
        for (const m of list.slice(1)) await api.I18n.mergeModule(LANG, m);
        await api.I18n.loadFullLocalisation();
    }

    /** Import a browser ES module (no DOM/D3 at module top level) with window = vm global. */
    async function importBrowserModule(relPath) {
        globalThis.window = win;
        return import(pathToFileURL(path.join(REPO_ROOT, relPath)).href);
    }

    /**
     * Text of a localisation key, or null when the loaded localisation has no (non-empty)
     * text for it. Unlike checking `I18n.t(key) !== key`, this also accepts keys whose text
     * equals the key ("OK" -> "OK"). Same cleanup as I18n.t (icons removed, spaces collapsed).
     */
    function locText(key) {
        if (!key || typeof key !== 'string') return null;
        const data = api.I18n.getData();
        return data && data[key] ? api.I18n.t(key) : null;
    }

    /** Like locText, but keeps line breaks (I18n.tMultiline). */
    function locTextMultiline(key) {
        if (!locText(key)) return null;
        return api.I18n.tMultiline(key) || api.I18n.t(key);
    }

    return { ...api, window: win, setLocModules, importBrowserModule, locText, locTextMultiline };
}
