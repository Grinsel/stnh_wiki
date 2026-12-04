// Shared constants for the /ai/ plain-text mirror generator.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

/** Absolute path of the wiki repository root (update/ai/lib -> repo). */
export const REPO_ROOT = path.resolve(here, '..', '..', '..');

/** File extension of every mirror page (static HTML with real <a href> links, see README). */
export const PAGE_EXT = '.html';

/** Output directory name below the repo root. Also the URL path segment. */
export const AI_DIR_NAME = 'ai';
export const AI_ROOT = path.join(REPO_ROOT, AI_DIR_NAME);

/** Directory with the area modules (auto-discovered, see README). */
export const AREAS_DIR = path.resolve(here, '..', 'areas');

/** Production site URL. The committed output is always built with this base. */
export const DEFAULT_SITE_URL = 'https://www.stnewhorizons.org/';

/**
 * Base URL of every absolute URL in the output: links between mirror pages
 * (SITE_URL + "ai/<path>.html"), interactive wiki pages, pictures, llms.txt, sitemap.xml.
 * DEFAULT_SITE_URL unless the run sets another base with --base-url (setSiteUrl) for local
 * testing. A live binding: importers always see the current value.
 */
export let SITE_URL = DEFAULT_SITE_URL;

/** Set the base URL (http/https, normalised to end with "/"). Call before anything is built. */
export function setSiteUrl(url) {
    const s = String(url || '').trim();
    let u;
    try { u = new URL(s); } catch { throw new Error(`--base-url: not a URL: "${s}"`); }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error(`--base-url: must be http:// or https://, got "${s}"`);
    if (u.search || u.hash) throw new Error(`--base-url: must not contain "?" or "#": "${s}"`);
    SITE_URL = u.href.endsWith('/') ? u.href : u.href + '/';
    return SITE_URL;
}

/** Absolute URL of the mirror page at an ai/-relative POSIX path ("ships/index.html"). */
export function mirrorUrl(relPath) {
    return `${SITE_URL}${AI_DIR_NAME}/${String(relPath).split('/').map(encodeURIComponent).join('/')}`;
}

/** Prefix shared by all mirror page URLs (SITE_URL + "ai/"). */
export function mirrorBase() {
    return `${SITE_URL}${AI_DIR_NAME}/`;
}

/** Hard limit per generated page, in bytes (UTF-8), measured on the written HTML file. */
export const MAX_PAGE_BYTES = 50 * 1024;

/** Index pages are packed up to this size (written HTML), leaving headroom below the limit. */
export const INDEX_TARGET_BYTES = 45 * 1024;

/** Item pages whose written HTML is larger than this are split into parts at "## " section borders. */
export const ITEM_SPLIT_BYTES = 48 * 1024;

/** Language of the mirror. Only English localisation is ever read. */
export const LANG = 'english';
export const LANG_SHORT = 'en';
