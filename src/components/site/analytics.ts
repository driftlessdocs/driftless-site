// driftlessdocs.com only: the Google Analytics 4 measurement ID (G-XXXXXXXXXX).
// Empty means no analytics: no banner, no Google requests, and the privacy page says so.
export const GA_ID = '';
/** True when building driftlessdocs.com itself (the repo root), not an example site in examples/. */
export const mainSite = process.env.DRIFTLESS_ROOT === process.cwd();
export const gaEnabled = import.meta.env.PROD && GA_ID !== '' && mainSite;
