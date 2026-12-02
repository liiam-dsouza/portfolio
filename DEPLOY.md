# Deploying liamdsouza.com

`pnpm build` writes a plain static site to `dist/`. Any static host works. The build step also
generates the files a host needs:

| File                                                                                                | What it's for                                                                                                          |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `dist/*.html`                                                                                       | One prerendered page per route (`/about` → `about.html`)                                                               |
| `dist/404.html`                                                                                     | Served for unknown paths (terminal-styled 404)                                                                         |
| `dist/_headers`                                                                                     | Security headers + a CSP whose `script-src` hashes every inline script (Cloudflare Pages, Netlify)                     |
| `dist/_redirects`                                                                                   | 301 redirects from the old site's URLs (`/posts/...`, `/resources/...`) to their new pages (Cloudflare Pages, Netlify) |
| `dist/rss.xml`, `garden.xml`, `sitemap.xml`, `robots.txt`, `humans.txt`, `.well-known/security.txt` | Feeds, SEO, CTF clues                                                                                                  |
| `dist/og/**.png`                                                                                    | Per-page social preview images                                                                                         |

Build settings for every host: **Node 24**, **pnpm**, build command `pnpm build`, output directory `dist`.

## Cloudflare Workers (recommended)

1. Push the repo to GitHub, then go to Cloudflare dashboard → Workers & Pages → Create application → connect the repo.
2. Build command `pnpm build`. Deploy command `npx wrangler deploy` (the default).
3. Under Advanced settings → build variables, set `NODE_VERSION=24`. pnpm is picked up from `packageManager` in package.json.
4. Add the custom domain `liamdsouza.com` (and `www` → redirect) under the Worker's Settings → Domains & Routes.

`wrangler.jsonc` serves `dist/` as static assets: `about.html` at `/about`, `404.html` for missing
paths, and `dist/_headers` and `dist/_redirects` applied. Nothing else to configure.

## Netlify

Same settings, plus a `netlify.toml` if you prefer config in the repo:

```toml
[build]
  command = "pnpm build"
  publish = "dist"
[build.environment]
  NODE_VERSION = "24"
```

Netlify reads `dist/_headers` and serves `404.html` automatically. Pretty URLs (`/about`) work out of the box.

## Vercel

Vercel ignores `_headers`. Use **Framework: Other**, build `pnpm build`, output `dist`, and add `vercel.json`:

```json
{
  "cleanUrls": true,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

The CSP's script hashes change whenever an inline script changes, so on Vercel copy the
`Content-Security-Policy` line from `dist/_headers` into `vercel.json` after a build, or deploy to
Cloudflare/Netlify where it's applied automatically.

## Before going live

- Replace every `[SAMPLE]` entry and fill in `TODO(Liam)` values (checklist in `data/README.md`).
  A production build **fails** if `[SAMPLE]` or `TODO(Liam)` text would reach a page.
- Add `public/pgp.asc` and the fingerprint in `data/site.ts` (the footer PGP item appears automatically).
- Add `public/liam-dsouza-cv.pdf` and set `site.cv`.
- Set `site.repo` if the source is public (enables "view source" in the palette and colophon).
- Analytics stay off unless you set `site.analytics.provider` (there's no wiring yet; there are no trackers).
