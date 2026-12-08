# driftless-site

The source of [driftlessdocs.com](https://driftlessdocs.com): the Driftless website and guide.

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
| `examples/open-webui/` | The Open WebUI example site, a second Driftless site in this repo. Run it with `npm run example:dev`. |

The product that these docs describe is the framework repo, `MitchStares/driftless`. Keep a checkout of it beside this one (`../driftless`). The drift checks compare each page with the framework code. While the framework repo is private, the drift workflow needs a `PRODUCT_REPO_TOKEN` secret.

## Deploy

Cloudflare Workers, from `wrangler.jsonc`: build command `npm run build`, deploy command `npx wrangler deploy`. Set the build variable `SITE_URL` to `https://driftlessdocs.com`.

The Open WebUI example is a second Worker from the same repo, at https://openwebui.driftlessdocs.com: build command `npm run example:build`, deploy command `npx wrangler deploy -c examples/open-webui/wrangler.jsonc`. Its site URL is in `examples/open-webui/driftless.config.ts`, so it needs no `SITE_URL` variable.

## Licence

MIT. See [LICENSE](LICENSE).
