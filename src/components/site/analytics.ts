// driftlessdocs.com only: the Google Tag Manager container ID (GTM-XXXXXXX). The container loads Google Analytics.
// If you add any other tag to the container, update src/routes/privacy.astro and the cookie banner text first.
// Empty means no analytics: no banner, no Google requests, and the privacy page says so.
export const GTM_ID = 'GTM-PDK4MJB6';
/** True when building driftlessdocs.com itself (the repo root), not an example site in examples/. */
export const mainSite = process.env.DRIFTLESS_ROOT === process.cwd();
export const gaEnabled = import.meta.env.PROD && GTM_ID !== '' && mainSite;
