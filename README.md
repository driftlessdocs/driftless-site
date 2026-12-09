<p align="center">
  <a href="https://driftlessdocs.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/brand/lockup-dark.svg">
      <img alt="Driftless" src="public/brand/lockup-light.svg" height="44">
    </picture>
  </a>
</p>

<p align="center">
  The source of <a href="https://driftlessdocs.com"><b>driftlessdocs.com</b></a>.<br>
  Built with Driftless, and drift-checked against the framework code.
</p>

<p align="center">
  <a href="https://github.com/driftlessdocs/driftless-site/actions/workflows/ci.yml"><img alt="Build" src="https://github.com/driftlessdocs/driftless-site/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://driftlessdocs.com"><img alt="Website: driftlessdocs.com" src="https://img.shields.io/badge/website-driftlessdocs.com-0f766e"></a>
  <a href="https://github.com/driftlessdocs/driftless"><img alt="Framework: driftlessdocs/driftless" src="https://img.shields.io/badge/framework-driftlessdocs%2Fdriftless-0f766e"></a>
  <a href="LICENSE"><img alt="Licence: MIT" src="https://img.shields.io/badge/licence-MIT-0f766e"></a>
</p>

<p align="center">
  <a href="https://driftlessdocs.com"><b>Website</b></a> ·
  <a href="https://driftlessdocs.com/introduction"><b>Guide</b></a> ·
  <a href="https://openwebui.driftlessdocs.com/"><b>Example site</b></a> ·
  <a href="https://github.com/driftlessdocs/driftless"><b>Framework</b></a>
</p>

<p align="center">
  <a href="https://openwebui.driftlessdocs.com/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/media/example-intro-dark.webp">
      <img alt="The Open WebUI example: a Driftless docs page with the navigation, the page content and the On this page list." src="public/media/example-intro-light.webp" width="100%">
    </picture>
  </a>
</p>

> [!NOTE]
> **Do you want to use Driftless for your own docs?** Start from the [framework repo](https://github.com/driftlessdocs/driftless), not from this repo:
>
> ```bash
> cd my-app && npx github:driftlessdocs/driftless init docs-site
> ```
>
> This repo is one site made with Driftless. It has a copy of the framework code, and that copy can be behind the framework.

## What is in this repo

| Site | Address | Source |
|---|---|---|
| **Website and guide** | [driftlessdocs.com](https://driftlessdocs.com) | `landing/` (the home page) and `docs/` (the guide) |
| **Open WebUI example** | [openwebui.driftlessdocs.com](https://openwebui.driftlessdocs.com/) | `examples/open-webui/`, a second Driftless site in the same repo |

The example documents [Open WebUI](https://github.com/open-webui/open-webui) `v0.13.5` from end to end: pages, diagrams, screenshots and clips.

## Run it

You need Node.js 24 or later.

```bash
npm install
npm run dev            # the website: http://127.0.0.1:4322
npm run example:dev    # the Open WebUI example
```

`npm run build` and `npm run example:build` write the static files to `dist/`.

## How the pages stay current

These docs describe the framework, so the framework is the product repo.

1. Keep a checkout of [driftlessdocs/driftless](https://github.com/driftlessdocs/driftless) beside this one, at `../driftless`.
2. `docs/source-map.json` links each page to the framework files it describes.
3. `npm run check:drift` lists the pages whose framework files changed after the last check of the page.
4. The `drift` workflow runs that check each Monday and keeps one "Docs drift" issue up to date.

The framework repo is public, so the workflow needs no token.

## Where things are

| Path | What it holds |
|---|---|
| `driftless.config.ts` | The brand (Geist, petrol, paper), the landing page switch and the product repo |
| `landing/` | The home page at `/` |
| `docs/pages/` | The guide. `agents.mdx` is the page for coding agents. |
| `docs/nav.ts` | The tabs, groups and page order |
| `docs/source-map.json` | The framework files behind each page |
| `examples/open-webui/` | The Open WebUI example: its config, pages, screenshots and clips |
| `src/`, `scripts/` | A copy of the framework code |

Write each page to [STYLE-GUIDE.md](STYLE-GUIDE.md). Check the prose with `npm run prose -- <file>`.

## Deploy

Each site is a Cloudflare Worker that serves the static files. Both Workers build from `main` in this repo.

| Worker | Build command | Deploy command | Build variable |
|---|---|---|---|
| `driftless-site` | `npm run build` | `npx wrangler deploy` | `SITE_URL=https://driftlessdocs.com` |
| `driftless-openwebui` | `npm run example:build` | `npx wrangler deploy -c examples/open-webui/wrangler.jsonc` | None. The site URL is in `examples/open-webui/driftless.config.ts`. |

Only this site uses Cloudflare. Driftless sites run on any static host. See [Deploy](https://driftlessdocs.com/deploy).

## Licence

MIT. See [LICENSE](LICENSE). Third-party notices are in [NOTICE.md](NOTICE.md).
