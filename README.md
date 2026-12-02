# liamdsouza.com

Source for [liamdsouza.com](https://liamdsouza.com), my personal site. It's a static, fully prerendered React site with a terminal personality: a command palette, a working in-browser terminal with a virtual filesystem, keyboard navigation, a boot sequence, and a few secrets for the curious.

![CI](../../actions/workflows/ci.yml/badge.svg)

## Highlights

- **Every route is prerendered** to plain HTML with `vite-react-ssg`. No server, and no blank page while JavaScript loads.
- **Content is data.** Projects, writing, garden notes, talks, workshops and site config all live in [`/data`](data/README.md) as MDX and TypeScript. Each one is validated with zod at build time, so bad content fails the build and names the file and field.
- **Terminal-first navigation.** Press <kbd>⌘K</kbd> / <kbd>Ctrl+K</kbd> to open a fuzzy-search palette. `g` then a letter jumps between pages, and <kbd>\`</kbd> opens a terminal where you can `ls`, `cat`, `open` and more.
- **Accessible and calm by default.** It's tested for WCAG with axe and treats light and dark as equals. One **EFFECTS: OFF** switch, or your OS reduced-motion setting, turns off every animation.
- **No trackers or third-party scripts.** A strict CSP hashes every inline script.
- **Brutalist design system.** Radius 0, 2px borders, hard offset shadows, no gradients. The tokens are in [`src/styles/globals.css`](src/styles/globals.css).
- **Generated extras.** Per-page Open Graph images (satori + resvg), RSS feeds, a sitemap and Shiki-highlighted code, all made at build time.

There are easter eggs too. Poking around is half the fun, so this README doesn't list them.

## Stack

| Area      | Tools                                                                   |
| --------- | ----------------------------------------------------------------------- |
| Framework | React 19, TypeScript (strict), Vite 8, React Router 6, `vite-react-ssg` |
| Styling   | Tailwind CSS v4, shadcn/ui on Radix, `motion`                           |
| Content   | MDX, zod, Shiki, remark-gfm                                             |
| UI bits   | cmdk (palette), Fuse.js (fuzzy search), vaul, sonner, lucide            |
| Quality   | ESLint, Prettier, Vitest, Playwright + axe-core, GitHub Actions         |

## Running it locally

You need **Node 24+** and **pnpm** (the version is pinned in `package.json`, and Corepack will pick it up).

```sh
pnpm install
pnpm dev            # http://localhost:5173
```

The dev server shows draft and `[SAMPLE]` entries. A production build hides them, and it **fails** if any placeholder text would ship.

| Command                                       | What it does                                                                                                                |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                                    | Dev server with drafts visible                                                                                              |
| `pnpm build`                                  | Prerenders every route to `dist/`, hides drafts, then checks `dist/`                                                        |
| `pnpm preview`                                | Serves `dist/` at http://localhost:4173                                                                                     |
| `pnpm build:samples` / `pnpm preview:samples` | The same, with drafts visible                                                                                               |
| `pnpm lint`                                   | ESLint and a Prettier check (`pnpm format` fixes formatting)                                                                |
| `pnpm typecheck`                              | `tsc --noEmit`                                                                                                              |
| `pnpm test`                                   | Vitest unit tests                                                                                                           |
| `pnpm e2e`                                    | Playwright: every route in light and dark, desktop and mobile, plus axe. First run: `pnpm exec playwright install chromium` |

CI runs lint, typecheck, unit tests, build and e2e on every push and pull request.

## Project layout

```
data/      all content and config: MDX entries, site settings, zod schemas (see data/README.md)
src/
  pages/      one component per route
  components/ layout, cards, home modules, overlays (palette, terminal drawer, boot), shadcn ui
  terminal/   the terminal: commands, virtual filesystem, renderer
  eggs/       easter eggs
  lib/        small shared hooks and helpers
  styles/     design tokens and global CSS
scripts/   build steps: MDX pipeline, post-build (OG images, feeds, headers), dist checks
tests/     unit tests and Playwright e2e specs
public/    static files served as-is
assets/    source art (not shipped)
```

## Docs

- [`GUIDE.md`](GUIDE.md) covers every feature and what to edit to change it. **It contains spoilers.**
- [`data/README.md`](data/README.md) has copy-paste templates for each content type.
- [`DEPLOY.md`](DEPLOY.md) covers hosting. The output is a plain static `dist/` that works on Cloudflare Pages, Netlify or any static host.

## Using this as a starting point

You're welcome to read the code and borrow ideas. If you fork it, please replace the content in `/data`, the photos and the logo with your own, because those are mine.
