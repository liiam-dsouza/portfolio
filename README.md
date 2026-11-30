# liamdsouza.com (v2)

Source for [liamdsouza.com](https://liamdsouza.com). It's a static, prerendered React site with a terminal personality.

## Setup

```sh
pnpm install
pnpm dev            # http://localhost:5173 (drafts/SAMPLE entries visible)
```

## Scripts

| Script                                        | What it does                                                                                                                                     |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm dev`                                    | Dev server, drafts visible                                                                                                                       |
| `pnpm build`                                  | Prerender every route to `dist/`, drafts hidden, then sanity-check `dist/`                                                                       |
| `pnpm preview`                                | Serve `dist/` at http://localhost:4173                                                                                                           |
| `pnpm build:samples` / `pnpm preview:samples` | Same, but with SAMPLE/draft entries visible (`VITE_SHOW_DRAFTS=1`)                                                                               |
| `pnpm lint`                                   | ESLint + Prettier check (`pnpm format` to fix)                                                                                                   |
| `pnpm typecheck`                              | `tsc --noEmit`                                                                                                                                   |
| `pnpm test`                                   | Vitest unit tests                                                                                                                                |
| `pnpm e2e`                                    | Playwright smoke test (builds with samples, every route, light and dark, desktop and mobile). First run: `pnpm exec playwright install chromium` |

## Using the site

[`GUIDE.md`](GUIDE.md) covers every feature (projects, writing, garden, about, terminal, palette, boot, easter eggs, the CTF) and what to edit for each.

## Adding content

All content and configuration lives in [`/data`](data/README.md), so you never need to touch `src/`. Invalid content fails the build with the file and field named.

## Layout

```
data/     content + config (see data/README.md)
src/      app code: components, pages, lib, styles
public/   static files served as-is (resources/, favicon, robots.txt)
assets/   source art. Not shipped; optimised copies go to src/assets or public/
```
