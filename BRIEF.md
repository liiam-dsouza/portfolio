# BRIEF — Liam D'Souza Portfolio v2 (liamdsouza.com)

> **For Claude Code.** Read this whole file before writing code. Build in the phases at the end (§14). Ask before deviating from anything marked **MUST**. Everything marked `TODO(Liam)` is a value only Liam can supply: use a clearly labelled placeholder, never invent it.
> This is a **full rebuild** of the existing site. Do not carry over old code.

Assets are in `./assets/` (logo videos, SVGs, reference screenshots). Copy them into the project as described in §6.

---

## 1. Goals and positioning

- A **sleek, professional** personal site with a **terminal / command-line personality** for programming audiences: recruiters, engineers, student and industry communities.
- Subject: Liam D'Souza, final-year Software Engineering student at QUT (Brisbane), graduating 2027. Community leader: Vice Chair of the ACS Queensland Emerging Professionals Committee, co-founder of the QUT AI & ML Society, QUT Student Ambassador, Chairman of the Executive Board for Tech Industry Night. Tagline from his branding: **"Educate and inspire with the power of technology"**.
- **MUST: honest content.** The reference screenshots in `assets/reference/` (02–06) use *invented* placeholder content ("staff-level engineer", fake benchmarks, `dsouza.dev`, a fake PGP key). Copy the **design language only**. Never ship those claims, metrics, email or key. Metrics shown on the site must come from real data files.
- Status badge (e.g. "OPEN_TO_GRADUATE_ROLES_2027") is configurable via `data/site.ts` and can be turned off. `TODO(Liam)`: confirm whether he's seeking roles.

## 2. Tech stack (MUST unless noted)

| Concern | Choice |
|---|---|
| Framework | React 19 + Vite + TypeScript (`strict`) |
| Styling | Tailwind CSS **v4** (CSS-first config, tokens as CSS variables) |
| Components | **shadcn/ui**, restyled to the design system (§3). Radius 0. |
| Animation | **`motion`** (formerly Framer Motion). Import from `motion/react`. |
| Routing | React Router (library mode) |
| Prerendering / SEO | `vite-react-ssg` (or equivalent) so every route is static HTML with correct meta and OG tags |
| Content | MDX via `@mdx-js/rollup` + `remark-frontmatter` + `remark-mdx-frontmatter`; code highlighting with Shiki (`@shikijs/rehype`) |
| Validation | `zod`. Every data file is validated at build time with readable errors. |
| Command palette | shadcn `Command` (cmdk) |
| Fuzzy search | `fuse.js` (index built at build time) |
| Fonts | Self-hosted via `@fontsource-variable/*`: **JetBrains Mono** (UI, labels, headings, code) and **Inter** (long-form body). Swappable through tokens. |
| Package manager | pnpm |
| Quality | ESLint + Prettier, `tsc --noEmit`, Vitest (unit), Playwright (smoke test of every route + palette + theme toggle) |
| CI | GitHub Actions: lint, typecheck, build, Playwright smoke |
| Hosting | Undecided. Output a plain static `dist/`. **Recommendation: Cloudflare Pages** (free, fast, custom headers via `_headers`). Keep host-agnostic and add a `DEPLOY.md` covering Cloudflare Pages, Vercel and Netlify. |
| Analytics | **None by default** (footer says "NO TRACKERS"). Optional privacy-friendly provider (Plausible/Umami) behind a flag in `data/site.ts`, off by default. |

Keep dependencies lean. Justify any addition beyond this list in the PR/commit message.

## 3. Design system

### 3.1 Principles
Clean, high-contrast, spec-sheet aesthetic. **Light and dark mode** are both first-class (system default, manual toggle, persisted, no flash on load). Terminal flavour comes from typography, labels, borders, code blocks, the palette and the terminal, **not** from a black CLI screen everywhere.

### 3.2 Colour tokens (CSS variables; Tailwind v4 `@theme`)

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#FFFFFF` | `#0A0A0A` |
| `--surface` | `#F6F6F8` | `#111113` |
| `--surface-accent` | `#EEF0FF` | `#14142B` |
| `--ink` | `#0A0A0A` | `#F4F4F5` |
| `--muted` | `#5B6070` | `#A0A5B5` |
| `--border-strong` | `#0A0A0A` | `#F4F4F5` |
| `--border-subtle` | `#D8DAE2` | `#2A2A32` |
| `--accent` (brand) | `#0000FF` | `#7070FF` |
| `--code-bg` | `#141414` | `#0F0F12` |

- **Brand colour is `#0000FF`.** It is ~8.6:1 on white (great) but only ~2.3:1 on near-black, so **dark mode uses the lifted `#7070FF`** (~5.1:1 on `#0A0A0A`) for any text/links/icons. Verify all pairs with a contrast checker and keep **WCAG AA** minimum.
- Accent used sparingly: primary CTA fill, links, active states, numbered markers, metric callouts, left-rule callouts, selection colour. No gradients.
- `::selection` = accent background with white text.
- Syntax theme: custom Shiki theme that fits the palette (light/dark pair), code blocks are dark in both modes as in the references.

### 3.3 Shape and surface language (from references)
- **Border radius 0 everywhere** (override shadcn `--radius: 0`).
- 2px solid `--border-strong` for cards, buttons, inputs; 1px `--border-subtle` for dividers.
- **Hard offset shadow** (no blur), e.g. `4px 4px 0 var(--ink)`, on card hover/lift and primary buttons. Hover moves the element `-2px,-2px` and grows the shadow.
- Focus ring: 2px `--accent` outline, 2px offset. Visible, never removed.
- Section headers use the pattern: `[BLOCK] NN_NAME // DESCRIPTION` with a rule beneath (see `05-inspo-skills-matrix.png`), e.g. `SELECTED PROJECTS // 2026   01 — 03`.
- Labels in `SNAKE_CASE`/UPPERCASE mono, items numbered `01, 02, 03…`, `//` separators, `[BACK_TO_INDEX]`-style bracket buttons, `>` read-more chevrons.
- Status badges: outlined mono pill-less rectangles (e.g. `PRODUCTION // ACTIVE`, `VERIFIED`). Only use badges whose claim is true and data-driven.
- Callout: left 3px accent rule + pale surface + mono text (the `CORE BENCHMARK:` strip).

### 3.4 Typography
- **JetBrains Mono**: nav, labels, headings, buttons, tags, metadata, code.
- **Inter**: long-form prose (blog posts, project writeups, bio paragraphs) at 17–18px, 1.7 line-height, ~68ch measure.
- **Linotype Feltpen is for the logo only.** It exists as the logo assets in §6. **Do not embed or redistribute the font file.**
- Fluid type scale via CSS clamp; headings tight-tracked.

### 3.5 Motion (`motion/react`)
- Purposeful and quick (150–300ms), spring/ease-out. Page transitions: short fade/slide with a terminal "cursor wipe". Cards: hard-shadow lift. Section reveal on scroll (once). Typewriter for terminal lines.
- **MUST honour `prefers-reduced-motion`**: disable boot sequence animation, typewriter, wipes, easter-egg animations. Provide an explicit **"EFFECTS: ON/OFF"** toggle (footer + palette) persisted to localStorage.

### 3.6 shadcn
Initialise with `radius: 0`, CSS variables mapped to the tokens above. Install at least: `button, card, badge, command, dialog, drawer/sheet, input, tabs, tooltip, separator, scroll-area, toggle, sonner`. Restyle to §3.3 (don't leave default shadcn look).

## 4. Content architecture: everything editable from `/data` (MUST)

A single root-level **`/data`** folder (alias `@data`) holds *all* content and configuration. Adding or editing content must **never** require touching `/src`. Pages import from the relevant data module via a typed barrel (`data/index.ts`), validated with zod at build time (build fails with a clear message pointing at the file and field).

```
data/
  site.ts            # name, tagline, email, pgp, socials, nav, footer, status badge, analytics flag, SEO defaults, theme defaults
  about.ts           # bio paragraphs, photo, timeline[], education[], highlights[]
  community.ts       # leadership & community roles[]
  skills.ts          # skill groups[], with `featured` flags (blue chips)
  speaking.ts        # talks[]
  workshops.ts       # workshop metadata[]  (+ data/workshops/<slug>.mdx for the page body)
  uses.ts            # hardware / software / dotfiles groups[]
  now.ts             # "now" entries + lastUpdated
  terminal.ts        # motd, aliases, custom commands, fortunes, neofetch fields, virtual-FS options
  eggs.ts            # easter-egg copy: messages, konami, console banner, 404 text, idle screensaver text
  boot.ts            # boot sequence lines + timings
  projects/<slug>.mdx
  writing/<slug>.mdx
  garden/<slug>.mdx   # or .ts/.json for tiny snippets
  schema.ts          # zod schemas for everything above
  index.ts           # typed exports + helpers (sorted, filtered, draft-aware)
public/resources/    # downloadable workshop files (zip/pdf); referenced from data by path
```

**Rules**
- Dates are ISO strings. `draft: true` hides an entry in production builds (visible in dev).
- Slugs derive from filenames. Tags are free-form but listed/validated per section.
- Optional fields everywhere sensible, so partial entries still render gracefully (no empty boxes).
- Provide a `data/README.md` with copy-paste templates for every content type ("how to add a project / post / talk / workshop / snippet").

### Key schemas (zod; extend as needed)

```ts
// site.ts
site = {
  name: "Liam D'Souza", handle: "liiam-dsouza", domain: "liamdsouza.com",
  tagline: "Educate and inspire with the power of technology",
  email: "hello@liamdsouza.com",
  pgp: { fingerprint: "TODO(Liam)", shortLabel: "0xTODO…", publicKeyPath: "/pgp.asc" }, // never use placeholder keys from the mock
  socials: [{ id:"linkedin", url:"https://linkedin.com/in/liiam-dsouza" }, { id:"github", url:"https://github.com/liiam-dsouza" }, { id:"instagram", url:"https://instagram.com/liiam_dsouza" }], // verify handles
  status: { enabled: true, label: "OPEN_TO_GRADUATE_ROLES // 2027" }, // TODO(Liam) confirm
  cv: "/liam-dsouza-cv.pdf", // TODO(Liam) supply file
  nav: [...], analytics: { provider: null }
}

// project frontmatter (projects/<slug>.mdx)
{ title, summary, date, status?: string, specNo?: string, featured?: boolean, order?: number,
  coreMetric?: { label, value }, tech: string[], repo?: string, demo?: string, tags: string[],
  cover?: string, role?: string, team?: string, draft?: boolean }

// writing frontmatter
{ title, summary, date, updated?, tags: string[], cover?, draft?, canonicalUrl? }  // reading time computed

// speaking.ts entry
{ event, talkTitle, date, location?, role: "Speaker"|"Panelist"|"MC"|"Host",
  abstract?, image?, slides?, recording?, links?: [], featured?: boolean }

// workshops.ts entry
{ slug, title, summary, date?, audience?, duration?, level?, topics: string[],
  resources: [{ label, path, type: "pdf"|"zip"|"repo"|"link", size? }], featured?: boolean }

// garden entry (garden/<slug>.mdx)
{ title, date, tags: string[], language?, kind: "snippet"|"experiment"|"til", demo?, repo?, draft? }
```

**Seed content.** Ship with **clearly marked sample entries** so every layout is exercised (`SAMPLE` badge shown in dev, `draft: true`), plus a short checklist of real entries to add. Candidate real projects Liam may want to publish (confirm before publishing): JARVIS n8n voice assistant, Lanius rocketry avionics/simulation, UAV ground-control web dashboard, homelab + dotfiles setup, headless Raspberry Pi audio build.

## 5. Information architecture and pages

| Route | Page |
|---|---|
| `/` | **Dashboard / home** (see §5.1) |
| `/about` | Bio, photo, experience timeline, education, community & leadership, skills matrix, CV download |
| `/projects`, `/projects/:slug` | Index (filter by tag) and **spec-sheet writeup** (§5.2) |
| `/writing`, `/writing/:slug` | Blog index (tags, search, RSS) and post (TOC, reading time, prev/next, share, copy-code) |
| `/workshops`, `/workshops/:slug` | Workshop listing and detail with downloadable resources |
| `/speaking` | Talk archive (featured image, slides, recording links) |
| `/garden`, `/garden/:slug` | Digital garden: card grid with code previews, tag/language filters, copy-code |
| `/uses` | Dev environment: hardware, terminal, editor, dotfiles, homelab |
| `/now` | What Liam is focused on right now (+ "last updated") |
| `/community` | Leadership & community roles in more depth (or fold into `/about` if sparse; keep the home block either way) |
| `/contact` | Email, PGP, socials, CV, optional `mailto` button |
| `/terminal` | Full-page interactive terminal (also a docked drawer, §8) |
| `/colophon` | How the site is built, fonts, stack, source link, changelog |
| `*` | Terminal-styled 404 (§9) |

Also generate: `/rss.xml` (writing) and `/garden.xml`, `/sitemap.xml`, `/robots.txt`, `/humans.txt`, `/.well-known/security.txt`, `/pgp.asc` (from data).

### 5.1 Home dashboard (modules in order; each links to its section page)
1. **Hero**: stacked logo lockup (§6), tagline, social handles row (icon + `/liiam-dsouza`), B&W cutout photo right, status badge, primary CTA `EXPLORE_PROJECTS →`, secondary `DOWNLOAD_CV.PDF`, `SSH: hello@liamdsouza.com`. Layout reference: `01-brand-composite.png`, `06-inspo-hero-cta.png`.
2. **Terminal strip**: `liam@portfolio:~$` line cycling through short whoami lines (typewriter), plus hint chips: `⌘K` palette, `` ` `` terminal, `?` shortcuts.
3. **SELECTED PROJECTS // YEAR**: 3 featured cards (`02-inspo-projects-cards.png`): title, one-liner, description, blue metric callout (if present), tech chips, `VIEW_SPEC & RFC →`, `SRC ↗`.
4. **Three columns** (`04-inspo-writing-speaking-resources.png`): RECENT WRITING (4 posts, numbered, date // read time // READ >) | SPEAKING (featured image + 3 talks) | RESOURCES (workshop files + a featured "WORKSHOP INTENSIVE" card with download button).
5. **COMMUNITY & LEADERSHIP**: tiles for each role (ACS QLD EPC, QUT AI & ML Society, Tech Industry Night, Student Ambassador).
6. **DIGITAL GARDEN**: latest 4–6 snippet cards with code preview.
7. **SKILLS MATRIX** (`05-inspo-skills-matrix.png`): grouped chips, `featured` ones filled blue-outlined. Use Liam's real skills, not the mock's.
8. **NOW** mini-card.
9. Closing CTA block (`06-inspo-hero-cta.png` style) and footer (§7).

Each module hides itself gracefully if its data array is empty.

### 5.2 Project spec-sheet page (`03-inspo-project-detail-page.png`)
Header bar (`[BACK_TO_INDEX]`, `SPEC_NO`, `SHARE`), title block (index badge, status badge, `OPEN_REPOSITORY ↗`, one-liner, core-metric callout, tech list), then MDX body using numbered sections via custom MDX components: `<Section n="1.0" title="…">`, `<Diagram>` (ASCII/pre or image/SVG), `<Decisions>`/`<Decision status="…" design rationale>`, `<Benchmarks>` table, `<CodeExcerpt file="src/…">` with filename header + `COPY_CODE`, `<Callout>`. Footer with prev/next project and `RETURN TO PORTFOLIO INDEX`. Writeups must work without any optional component.

## 6. Logo, boot sequence and hero logo (assets in `./assets/`)

| File | Use |
|---|---|
| `logo-write-blue.webm` | Handwriting animation, `#0000FF` strokes, **VP9 with alpha**, 1728×368, 5s. For light backgrounds. |
| `logo-write-blue-dark.webm` | Same in `#7070FF` for dark backgrounds / boot screen. |
| `logo-write-white.webm` | White strokes, transparent. For on-image uses. |
| `logo-write-fallback.mp4` | Cropped **white-on-black** H.264, no alpha. For browsers without WebM alpha (see below). |
| `logo-write-source-4k.mp4` | Original 4K master. **Do not ship.** For re-encoding only. |
| `logo.svg` | Single-line traced logo, `currentColor` fill. Nav, favicon, OG image, reduced-motion final state. |
| `logo-stacked.svg` | Two-line lockup matching `01-brand-composite.png` (LiAM / D'SOUZA). Hero. |
| `logo-final-{blue,blue-dark,white}.png` | Transparent final-frame stills (3456×736). |
| `reference/01…06` | Brand composite + design inspiration screenshots. **Reference only; do not ship.** |

Notes:
- The video is a **single-line** write-on; the brand composite is **stacked**. Use the video in the boot sequence and (when boot is skipped) the hero; use `logo-stacked.svg` in the static hero.
- The traced SVGs are generated by contour tracing. If edges look rough, re-trace the final frame with `potrace` at higher resolution (`brew install potrace`) and replace.
- `TODO(Liam)`: supply the original **cutout photo** (transparent PNG, B&W). The brand composite can't be cleanly split, so use a crop of `01-brand-composite.png` as a placeholder. Ship hero photo as AVIF/WebP with a PNG fallback, `fetchpriority="high"`.
- **Playback support chain** (feature-detect; don't UA-sniff): `video/webm; codecs="vp9"` with alpha → WebM. Safari's WebM alpha is unreliable, so treat it as unsupported unless detected. Preferred Safari path: generate an **HEVC-with-alpha `.mov`** on a Mac (e.g. `ffmpeg -c:v hevc_videotoolbox -alpha_quality 0.75 -tag:v hvc1 …` from the alpha WebM or via a PNG-sequence; verify it plays in Safari). Final fallback on the **dark boot screen**: play `logo-write-fallback.mp4` in an `isolation:isolate` container with a brand-blue `mix-blend-mode: multiply` overlay (white × blue = blue, black stays black). On a **light** surface with no alpha support, fall back to the static SVG with a CSS `clip-path` left-to-right wipe.
- Always `muted playsinline preload="auto"`, no controls, `poster` = final frame, and a `<noscript>`/reduced-motion path that shows the static SVG immediately.

### Boot sequence (MUST be skippable; configured in `data/boot.ts`)
- Shown **once per browser session** (`sessionStorage`), only on the first navigation to `/`. Force with `?boot=1`, disable with `?boot=0`. Never during prerender, never when reduced-motion/effects are off.
- Full-viewport **near-black terminal screen** regardless of theme. Total ≤ ~3.5–4s. **Any key / click / Esc skips** (show a subtle `press any key to skip`).
- Sequence: BIOS-style lines type out quickly (e.g. `[ OK ] mounting /home/liam`, `[ OK ] loading brand colour 0x0000FF`, `[ OK ] starting community services`, `[ .. ] handwriting.service`) → the **transparent logo-write video plays, centred, on the black screen** (use the dark-blue version) → `> welcome.` / `launching liamdsouza.com` → a cursor-wipe or horizontal scanline reveals the real page. Write lines as data; keep them truthful and playful, no fake claims.
- After the boot has played, the hero uses the static stacked SVG (don't replay). If boot was skipped or already seen, the hero may play the blue write-on once, then hold the last frame.

## 7. Footer (MUST — specific requirements)
Reference: footer strip in `03-inspo-project-detail-page.png`.
- Left: `© 2026 LIAM D'SOUZA // NO TRACKERS` (year from build date).
- Right: `SSH: hello@liamdsouza.com` | `PGP: <short fingerprint>…` | `GITHUB`.
- **The email and the trailing-ellipsis PGP text are click-to-copy.** On hover the text turns **accent blue** (`--accent`, which is the lifted blue in dark mode). On click: copy to clipboard (email → the address; PGP → the **full fingerprint**), swap the text to `COPIED ✓` for ~1.5s, announce via an `aria-live="polite"` region, then revert. Implement as real `<button>`s (keyboard accessible, visible focus), with a `navigator.clipboard` → `execCommand('copy')` fallback, and a tooltip `click to copy`.
- Also in footer: theme toggle, `EFFECTS: ON/OFF`, link to `/colophon`, `/pgp.asc` ("download key"), RSS.
- `TODO(Liam)`: PGP fingerprint and public key (`/pgp.asc`). Until provided, render `PGP: (add key in data/site.ts)` in dev and hide the item in production.

## 8. Terminal features (core personality)

### 8.1 Command palette (⌘K / Ctrl+K)
Terminal-styled `Command` dialog with a `>` prompt. Groups: **Navigate** (all routes), **Content** (fuzzy search across projects, posts, snippets, talks, workshops), **Actions** (toggle theme, toggle effects, copy email, copy PGP, download CV, open terminal, view source repo), **Fun** (run an easter egg). Type `>` for commands, plain text for search. Shows shortcuts on the right.

### 8.2 Keyboard shortcuts (`?` opens a help overlay; all disabled while typing in inputs)
`g h` home · `g p` projects · `g w` writing · `g s` speaking · `g k` workshops · `g d` garden · `g a` about · `g c` contact · `g u` uses · `t` toggle theme · `/` open search · `` ` `` toggle terminal drawer · `?` shortcuts · `Esc` close. Vim-style `j/k` to move between items in lists is a nice-to-have. Show shortcut hints in tooltips.

### 8.3 Interactive terminal (`/terminal` page and a docked drawer toggled by `` ` ``)
- Prompt: `liam@portfolio:~$`. Blinking block cursor. Command history (↑/↓), **tab completion**, `Ctrl+L` clear, `Ctrl+C` cancel, click-to-focus, mobile-friendly input.
- **Virtual filesystem generated from `/data`**: `~/about.md`, `~/projects/<slug>.md`, `~/writing/…`, `~/garden/…`, `~/speaking/…`, `~/workshops/…`, `~/contact.txt`, `~/.secrets` (egg). `ls`, `cd`, `cat`, `tree`, `pwd`, `open <path>` (navigates the site), `head`.
- **Commands**: `help`, `man <cmd>`, `whoami`, `about`, `projects`, `writing`, `talks`, `workshops`, `garden`, `skills`, `now`, `uses`, `contact`, `email` (copies), `pgp` (prints + copies fingerprint), `cv`, `goto <route>`, `theme [light|dark|toggle]`, `effects [on|off]`, `search <q>`, `history`, `clear`, `echo`, `date`, `uname -a`, `neofetch` (ASCII logo + facts from data), `git log` (timeline from `about.ts`), `exit` (closes drawer).
- **Fun commands**: `sudo` (denied with attitude), `sudo make me a sandwich`, `rm -rf /` (fake deletion animation, then "just kidding, restoring from backup"), `cowsay`, `fortune` (from `terminal.ts`), `matrix`, `sl`, `ping`, `ssh`, `vim` / `nano` / `emacs` (jokes; `:q` / `:wq` to escape), `hack` / `nmap` (harmless fake output), `42`, `launch` (ASCII rocket countdown), `coffee`. Unknown commands: `bash: foo: command not found` + "did you mean …?" (fuzzy).
- Output is an `aria-live` log; the terminal must never trap keyboard focus (Esc exits); provide a text-only/no-animation mode. All copy comes from `data/terminal.ts`; adding a command must be a data/handler-registry change, not a rewrite.

## 9. Easter eggs and personality (all copy in `data/eggs.ts`; all skippable; all respect the effects toggle)
**Tier 1 (build):**
1. **Konami code** (↑↑↓↓←→←→BA): matrix-style rain in `#0000FF`, a toast, and unlocks a hidden theme (e.g. "phosphor green" / "amber CRT") togglable in the palette.
2. **Logo clicks**: click the logo 5× → ASCII **rocket launch** with countdown (nod to his rocketry) and the page "lifts off" briefly.
3. **DevTools console banner**: ASCII logo, a friendly "you're curious, let's talk — hello@liamdsouza.com", and a hint at the hidden CTF.
4. **Hidden mini-CTF**: a few easy, layered clues (console, `robots.txt`, `humans.txt`, `.well-known/security.txt`, a base64 string in the terminal `~/.secrets`) leading to a flag that unlocks a secret `/flag` page. Light-hearted, solvable in a few minutes; fits his CTF background.
5. **Terminal-styled 404**: `bash: /whatever: No such file or directory`, a `Did you mean:` list (fuzzy match to real routes), `[GO_HOME]`.
6. **Theme-switch CRT flicker** (short scanline/flicker transition; off when effects are off).
7. **Blurred-tab title**: when the tab loses focus, title becomes something like `come back! ▮`; restores on focus.
8. **Blinking caret** on hero headings and section labels; copy-code buttons with `COPIED ✓`.
9. **Idle screensaver** after ~60s: starfield / bouncing logo / `top`-style fake process list; any input dismisses.
10. **`sudo` / `rm -rf /` terminal pranks** (see §8.3).

**Tier 2 (nice-to-have):** konami-unlocked "hacker" cursor; hover on photo does a brief glitch; footer "uptime" counter derived from a configurable start date; random `fortune` in the footer; `/humans.txt` with personality; a "you've found N/M secrets" tracker (localStorage) shown in the terminal via `achievements`; hidden `/hire-me` that redirects to contact with a wink.

Keep it tasteful: eggs never block content, never autoplay sound, never fire on mobile scroll accidents, and nothing flashes more than 3 times/second (photosensitivity).

## 10. Additions beyond the original list (all included)
Community & leadership; experience timeline (including the Work Integrated Learning placement); `/uses`; `/now`; hardware/labs as project and garden tags; global fuzzy search (via palette); RSS for writing + garden; `/colophon`; `humans.txt` and `security.txt`; terminal-styled 404; OG image generation per page at build time (satori + resvg: logo, title, accent bar); JSON-LD `Person` and `BlogPosting`; sitemap.

## 11. Responsive, performance, accessibility, SEO
- Mobile-first; breakpoints for 1 / 2 / 3-column dashboards; palette and terminal fully usable on touch (on-screen "run" chips for common commands).
- Targets: Lighthouse **≥ 95** in all four categories on production build; LCP < 2s; no layout shift from video/images (reserve dimensions); lazy-load below-the-fold media; lazy-load the terminal, Shiki themes and easter-egg code (route/idle-level code splitting). Total JS on first load kept lean.
- **A11y (WCAG 2.2 AA):** skip-to-content link, landmarks, logical heading order, visible focus, full keyboard operability (palette, terminal drawer, shortcuts discoverable and disable-able), `aria-live` for copy confirmations and terminal output, alt text for all meaningful images, ensure the logo video is decorative (`aria-hidden`) with the SVG carrying `aria-label="Liam D'Souza"`.
- SEO: per-route `<title>`, description, canonical, OG/Twitter cards, prerendered HTML, semantic markup, `lang="en-AU"`.
- Security headers (`_headers` / host equivalent): CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. No third-party scripts by default.

## 12. Repo conventions
`src/` (app code only: components, routes, hooks, lib, styles), `data/` (content, §4), `public/` (static, resources), `assets/` (source art; optimised copies go to `src/assets` or `public`), path aliases `@/` and `@data/`. Conventional Commits. Include `README.md` (setup, scripts, how to add content), `data/README.md`, `DEPLOY.md`, `CLAUDE.md` (short: stack, commands, "content lives in /data", "never add trackers", "keep radius 0").

## 13. Acceptance criteria (definition of done)
- [ ] All routes in §5 render prerendered, with correct meta, in light and dark.
- [ ] Adding a file in `data/projects|writing|garden` (or an entry in `speaking/workshops/community`) makes it appear on its index page **and** the relevant home module with no `src/` changes; invalid data fails the build with a clear error.
- [ ] Boot sequence plays once per session with the transparent logo video, is skippable, and is off for reduced-motion / `?boot=0`; works with the full fallback chain.
- [ ] Footer email and PGP are click-to-copy with blue hover, `COPIED ✓` swap and aria-live announcement.
- [ ] Palette, shortcuts, `/terminal` and drawer all work by keyboard and touch; terminal commands in §8.3 implemented.
- [ ] Tier 1 easter eggs in §9 implemented and togglable via effects switch.
- [ ] Contrast verified AA in both themes (dark uses `#7070FF` accent).
- [ ] Lighthouse ≥ 95; Playwright smoke passes in CI; no console errors.
- [ ] No placeholder claims, fake keys, or reference-screenshot content shipped.

## 14. Build phases
1. **P0 Foundation:** scaffold Vite+TS, Tailwind v4 tokens, shadcn (radius 0), fonts, theme provider (no-flash), routing + prerender, `/data` with zod schemas and barrel, `data/README.md`, CI.
2. **P1 Shell:** header/nav (with `logo.svg`), footer with click-to-copy (§7), theme + effects toggles, page transition, 404.
3. **P2 Home dashboard:** all modules in §5.1 driven from sample data; hero with stacked logo and placeholder photo.
4. **P3 Content pages:** projects (spec-sheet MDX components), writing, workshops (downloads), speaking, garden, about, community, uses, now, contact, colophon; RSS, sitemap, OG images.
5. **P4 Terminal layer:** palette, shortcuts + help overlay, terminal drawer + `/terminal`, virtual FS and command registry, **boot sequence** with the transparent video and fallback chain.
6. **P5 Personality:** Tier 1 easter eggs, mini-CTF, console banner, screensaver; Tier 2 if time.
7. **P6 Polish:** perf, a11y audit, Lighthouse, security headers, `DEPLOY.md`, replace sample content with real content as Liam supplies it.

## 15. Open items for Liam (`TODO(Liam)`)
PGP fingerprint + public key · hero cutout photo (transparent PNG) · CV PDF · confirm social handles (`/liiam-dsouza`, `/liiam_dsouza`) · open-to-work status · real projects/posts/talks/workshops/garden entries (and workshop resource files) · hosting choice · analytics yes/no · whether to keep the single-line or stacked logo as the primary lockup in the nav.
