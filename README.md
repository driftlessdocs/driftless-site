# driftless-site

The source of [driftlessdocs.dev](https://driftlessdocs.dev): the Driftless website and guide.

This repo was created from the [Driftless template](https://github.com/MitchStares/driftless), the same way you create a docs repo for your own product. To use Driftless, start from the template, not from this repo.

## Run it

```bash
npm install
npm run dev      # http://127.0.0.1:4322
```

## How it is set up

| Path | What it holds |
|---|---|
| `driftless.config.ts` | Brand (Geist, petrol, paper), the landing page switch, and the product repo |
| `landing/Landing.astro` | The landing page at `/` |
| `docs/pages/` | The guide, including `agents.mdx` for coding agents |
| `docs/source-map.json` | The framework files behind each page |

The product that these docs describe is the framework repo, `MitchStares/driftless`. Keep a checkout of it beside this one (`../driftless`). The drift checks compare each page with the framework code. While the framework repo is private, the drift workflow needs a `PRODUCT_REPO_TOKEN` secret.

## Deploy

Cloudflare Pages: build command `npm run build`, output folder `dist`. Set `SITE_URL` to `https://driftlessdocs.dev`.

## Licence

MIT. See [LICENSE](LICENSE).
