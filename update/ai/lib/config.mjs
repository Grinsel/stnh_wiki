// Shared constants for the /ai/ plain-text mirror generator.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

/** Absolute path of the wiki repository root (update/ai/lib -> repo). */
export const REPO_ROOT = path.resolve(here, '..', '..', '..');

/** Output directory name below the repo root. Also the URL path segment. */
export const AI_DIR_NAME = 'ai';
export const AI_ROOT = path.join(REPO_ROOT, AI_DIR_NAME);

/** Directory with the area modules (auto-discovered, see README). */
export const AREAS_DIR = path.resolve(here, '..', 'areas');

/** Public site URL (used for "interactive wiki page" links). */
export const SITE_URL = 'https://www.stnewhorizons.org/';

/** Hard limit per generated page, in bytes (UTF-8). */
export const MAX_PAGE_BYTES = 50 * 1024;

/** Index pages are packed up to this size, leaving headroom below the limit. */
export const INDEX_TARGET_BYTES = 45 * 1024;

/** Item pages larger than this are split into parts at "## " section borders. */
export const ITEM_SPLIT_BYTES = 48 * 1024;

/** Language of the mirror. Only English localisation is ever read. */
export const LANG = 'english';
export const LANG_SHORT = 'en';
