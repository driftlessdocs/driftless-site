// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { pageLinks } from './scripts/lib/page-links.mjs';

// Driftless sends no telemetry. Astro's CLI does by default, so turn it off for every command.
// Also turn off the dev server's check for new Astro versions on npm. Refer to PRIVACY.md.
// Astro reads both after it loads this config, before it sends anything.
process.env.ASTRO_TELEMETRY_DISABLED = '1';
process.env.ASTRO_DISABLE_UPDATE_CHECK = 'true';

// The site to build: the repo root, or another folder with DRIFTLESS_ROOT (for example examples/open-webui).
const root = resolve(process.env.DRIFTLESS_ROOT ?? '.');
process.env.DRIFTLESS_ROOT = root;
const { default: config } = await import(pathToFileURL(join(root, 'driftless.config.ts')).href);

export default defineConfig({
  output: 'static',
  // The site's full URL, for the sitemap and robots.txt: SITE_URL, else site.url in driftless.config.ts.
  // The site must be served from the root of its domain.
  site: process.env.SITE_URL || config.site.url || undefined,
  publicDir: join(root, 'public'),
  // Each site keeps its own content cache, so two sites can run at the same time.
  cacheDir: root === resolve('.') ? './node_modules/.astro' : join(root, '.astro'),
  outDir: join(root, 'dist'),
  // Pages build to <slug>/index.html, which every static host serves. Page URLs end in "/" (see href in
  // src/lib/nav.ts). 'ignore' keeps /drift working in the dev server too.
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // "/" is the site's landing page when it has one (site.landing), or a redirect to the first docs page.
  redirects: config.site.landing ? {} : { '/': `/${config.site.home}/` },
  integrations: [
    mdx(),
    {
      // After the build, links between pages get their trailing "/", so a click goes straight to the page.
      // It works on the built HTML, so it covers Markdown links, components and the landing page alike.
      name: 'driftless-page-links',
      hooks: { 'astro:build:done': ({ dir }) => pageLinks(fileURLToPath(dir)) },
    },
    {
      // Serves <site>/landing/Landing.astro at "/" when site.landing is on.
      name: 'driftless-landing',
      hooks: {
        'astro:config:setup': ({ injectRoute }) => {
          if (config.site.landing) injectRoute({ pattern: '/', entrypoint: './src/landing/LandingRoute.astro' });
        },
      },
    },
    {
      // driftlessdocs.com only: the pricing and privacy pages, and the Agent Skills Discovery index of the
      // Driftless skills in plugin/skills. Example sites in examples/ do not publish them.
      name: 'driftless-site-pages',
      hooks: {
        'astro:config:setup': ({ injectRoute }) => {
          if (root !== resolve('.')) return;
          injectRoute({ pattern: '/pricing', entrypoint: './src/routes/pricing.astro' });
          injectRoute({ pattern: '/privacy', entrypoint: './src/routes/privacy.astro' });
          injectRoute({ pattern: '/.well-known/agent-skills/index.json', entrypoint: './src/routes/agent-skills-index.json.ts' });
          injectRoute({ pattern: '/.well-known/agent-skills/[name]/SKILL.md', entrypoint: './src/routes/agent-skill.md.ts' });
        },
      },
    },
  ],
  // @site is the site folder. @driftless is the framework, for landing pages in any site folder.
  vite: { resolve: { alias: { '@site': root, '@driftless': resolve('src') } } },
  markdown: {
    // Code colours come from tokens in src/styles/tokens.css, so they follow the theme.
    shikiConfig: { theme: 'css-variables', wrap: false },
  },
});
