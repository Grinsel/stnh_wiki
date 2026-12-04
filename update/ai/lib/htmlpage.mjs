// Final form of a mirror page: generator Markdown -> ASCII typography -> HTML document.
//
// One function for both uses, so the size that the splitting logic (lib/site.mjs) measures is
// exactly the size of the file that is written (generate_ai_pages.mjs, check (b)).
import { mirrorUrl } from './config.mjs';
import { asciiTypography } from './typography.mjs';
import { markdownToHtml, htmlDocument, firstHeadingText } from './mdhtml.mjs';

/** Suffix of every page title except the root index. */
export const TITLE_SUFFIX = ' - STNH Wiki (text mirror)';

/**
 * @param {string} pagePath  ai/-relative POSIX path ("ships/index.html")
 * @param {string} md        the page as generator Markdown (first line "# Title")
 * @param {object} [opts]
 * @param {string} [opts.title]    full <title> (default: first heading + TITLE_SUFFIX)
 * @param {string[]} [opts.issues] receives converter issues (constructs outside the dialect)
 * @returns {{ md: string, html: string }} the typography-normalised Markdown and the document
 */
export function finalPage(pagePath, md, opts = {}) {
    const text = asciiTypography(md);
    const issues = opts.issues || [];
    const bodyHtml = markdownToHtml(text, issues);
    const title = opts.title || `${firstHeadingText(text) || pagePath}${TITLE_SUFFIX}`;
    const html = htmlDocument({ title, canonical: mirrorUrl(pagePath), bodyHtml });
    return { md: text, html };
}

/** Bytes of the written file for this page (UTF-8). */
export function finalPageBytes(pagePath, md, opts) {
    return Buffer.byteLength(finalPage(pagePath, md, opts).html, 'utf8');
}
