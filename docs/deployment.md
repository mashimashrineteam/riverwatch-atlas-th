# Deployment & CI

```
feature branch ──pull request──▶ GitHub Actions (CI): format, lint, build, 25 MiB check
                                  Cloudflare Pages: preview deployment of the PR
merge to main ──────────────────▶   Cloudflare Pages: production deployment
every day 06:00 (Thai time) ────▶ GitHub Actions (News): refresh public/data/news.json, commit if changed → deploy
```

There is **no API and no server** In this scale the site runs as static files on Cloudflare Pages. 
No secret is stored in this repository or in GitHub, Cloudflare pulls the code itself.

Cloudflare Pages limits each file to **25 MiB**. The largest file today is `tiles/rice-2026-ldd.pmtiles` (~18 MiB);
`npm run check:size` and CI fail before a deploy could break.

## Cloudflare Pages settings

- Build command `npm run build`, output directory `dist`.
- The site lives at **https://riverwatchth.org/**. That address is the default `SITE_URL` in `vite.config.js`; set the
  environment variable `SITE_URL` only to override it. It drives the canonical link, link previews and `sitemap.xml` (see [getting started](getting-started.md#site-address-optional)).
- [`public/_headers`](../public/_headers) sets caching and security headers:
  - `/assets/*` and `/fonts/*`: cached for a year (file names change when the content changes)
  - `/data/*`: cached for an hour, then refreshed in the background, so data updates appear within about an hour
  - all pages: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
- [`public/404.html`](../public/404.html): because it exists, Cloudflare Pages answers unknown paths with this page and
  a real **404** status, instead of serving the map at every address (its single-page-app fallback).

## CI (GitHub Actions)

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs on every push to `main` and every pull request:
`npm ci`, `npm run format:check` (Prettier), `npm run lint` (ESLint), a syntax check of `scripts/`, `npm run build`,
and `npm run check:size`. It needs no secrets.

[`.github/workflows/news.yml`](../.github/workflows/news.yml) runs `node scripts/news.mjs` daily (and on demand from
the Actions tab) and commits `public/data/news.json` only when the news changed, which triggers a Cloudflare deploy.
It needs "Read and write permissions" for workflows in the repository settings.

## Branches, commits and releases

- Work on a branch (`feature/…`, `fix/…`, `data/…`), open a pull request into `main`, merge when CI is green.
- Keep data updates (`public/data/`) in their own commits, e.g. `data: update rice fields 2027`.
- Version with tags: `npm version minor` (or `patch`/`major`) updates `package.json` and creates a `vX.Y.Z` tag;
  `git push --follow-tags`, then publish a GitHub Release describing the changes and data updates.
