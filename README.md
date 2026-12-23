# asrtech-web

Marketing site for the **asrtech** software store — a minimalistic, modern
catalog of products. Built with [Astro](https://astro.build) (static output,
zero client-side framework).

## Features

- **Product cards** on the home page → dedicated product detail pages with
  description, capabilities, GitHub repository link, Docker image link and a
  hand-drawn SVG UI mockup.
- **Two themes**: light (green / white / gray) and dark (black / green / white).
  Follows the system preference on first visit, remembers the manual choice in
  `localStorage`, and applies before first paint (no flash).
- **Three languages**: English (`/`), Russian (`/ru`), Spanish (`/es`) with
  `hreflang` alternates, `hreflang="x-default"`, and a language switcher that
  preserves the current page.
- **SEO**: per-page titles/descriptions, canonical URLs, Open Graph tags,
  semantic headings, skip link, and a `404` page.

## Development

```bash
npm install          # first time only
npm run dev          # dev server on http://localhost:4321/asrtech-web/
npm run check        # TypeScript / template diagnostics
npm run build        # static site → dist/
npm run preview      # serve dist/ locally (same /asrtech-web/ base)
```

## Deployment (GitHub Pages)

Push to `main` (or `master`) — `.github/workflows/deploy.yml` type-checks,
builds and publishes `dist/` via the official Pages actions. One-time setup:
**Settings → Pages → Source: GitHub Actions**.

The site is configured as a **project site** (`https://alserok.github.io/asrtech-web`),
so every internal URL carries the `/asrtech-web` base path. To host somewhere
else without code changes:

```bash
# custom domain (e.g. asrtech.dev pointed at Pages with a CNAME file)
SITE_URL=https://asrtech.dev BASE_PATH=/ npm run build

# user site (alserok.github.io, root)
SITE_URL=https://alserok.github.io BASE_PATH=/ npm run build
```

If you change the repo name, update `base` in `astro.config.mjs` to match.

## Structure

```
src/
  i18n/            # en.ts / ru.ts / es.ts dictionaries + locale helpers
  data/products.ts # product metadata (URLs, chips, status) — add products here
  layouts/Base.astro
  components/      # Header, Footer, ThemeToggle, LangSwitcher, ProductCard,
                   # ProductIcon, Mockup (SVG console design)
  components/pages # Home, ProductPage (localized via `locale` prop)
  pages/           # one thin file per locale: index, products/lightrail, 404
  styles/global.css  # design tokens (light/dark), all styling
public/            # favicon
```

### Adding a product

1. Add an entry to `src/data/products.ts` (slug, status, repo/docker URLs,
   chips, roadmap).
2. Add its localized copy under `<product>` in `src/i18n/{en,ru,es}.ts`.
3. Create `src/pages/products/<slug>.astro` plus `ru/` and `es/` copies
   (3–4 lines each — they just wire the dict + `ProductPage`).

## Notes

- `site` and `base` in `astro.config.mjs` hold the canonical origin and deploy
  path — see the deployment section above when the final domain is known.
- The Docker link points at `hub.docker.com/r/alserok/lightrail`; publish the
  image (referenced as `alserok/lightrail:latest` in the Lightrail examples)
  for the link to resolve.
