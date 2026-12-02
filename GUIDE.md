# Site guide: every feature, and how to feed it

This guide covers what the site does and what to edit to change it. Copy-paste templates for each content type are in [`data/README.md`](data/README.md). Deployment is in [`DEPLOY.md`](DEPLOY.md).

**Rule of thumb:** everything you'll ever edit is in `/data` (plus files in `public/`). You never need to touch `src/`.

---

## 1. Previewing

| Command                      | What you see                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------ |
| `pnpm dev`                   | Live-reloading dev server at http://localhost:5173. **Every `[SAMPLE]`/draft entry is visible.** |
| `pnpm preview:samples`       | Production build with samples visible, at http://localhost:4173 (closest to the real thing)      |
| `pnpm build && pnpm preview` | **Exactly what ships**: drafts hidden, empty sections hide themselves                            |

Anything with `draft: true` shows an orange dashed `SAMPLE // DRAFT` badge in previews and is removed from production. A production build **fails** if the text `[SAMPLE]` or `TODO(Liam)` would appear on any page, so placeholders can't slip out.

**To publish something:** write the real content, then delete `draft: true` (and the `[SAMPLE]` prefix).

---

## 2. Content, section by section

### Home dashboard (`/`)

Every module reads from the files below and **hides itself when it has nothing to show**:

| Module                                     | Fed by                                                                                                                                                     |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero: status badge, tagline, socials, CTAs | `data/site.ts` (`status`, `tagline`, `socials`, `cv`, `email`) and `about.photo`                                                                           |
| Terminal strip (typewriter)                | `data/terminal.ts` → `whoami`                                                                                                                              |
| 01 Selected projects                       | Projects with `featured: true` (first 3, by `order`, then newest)                                                                                          |
| Recent writing / Speaking / Resources      | Newest 4 posts / newest 3 talks (+ a talk with `featured: true` and an `image`) / workshop files (+ the `featured: true` workshop as "WORKSHOP INTENSIVE") |
| 03 Community                               | `data/community.ts`                                                                                                                                        |
| 04 Digital garden                          | Newest 6 garden entries                                                                                                                                    |
| 05 Skills matrix                           | `data/skills.ts` (`featured: true` = blue chip)                                                                                                            |
| Now card + closing CTA                     | `data/now.ts`, `site.cta`                                                                                                                                  |

### Projects: `data/projects/<slug>.mdx`

- The filename is the URL: `jarvis.mdx` → `/projects/jarvis`.
- **Index (`/projects`)** has a tag filter (from `tags`). Cards show `summary`, `description`, an optional `coreMetric` callout (**real, measured numbers only**), and `tech`. A **SRC ↗** link appears if `repo` is set.
- **Spec-sheet page** has:
  - a header bar with `[BACK_TO_INDEX]`, `specNo` and SHARE;
  - a title block with an index badge, an optional `status` badge (only if true), OPEN_REPOSITORY, and the metric/tech strip;
  - optional `role`, `team` and `demo`;
  - your MDX body, then prev/next links.
- **Components you can use in the body** (all optional, and plain Markdown works too):

````mdx
<Section n="1.0" title="Overview">
  Text…
</Section>

<Diagram caption="FIG 01 // TOPOLOGY">
```text
ascii art here

</Diagram>
<Diagram caption="FIG 02" src="/images/arch.svg" alt="Architecture diagram" />

<Decisions>
  <Decision n="3.1" title="Use io_uring" status="VERIFIED" design="What you chose" rationale="Why" />
</Decisions>

<Benchmarks
  caption="M1, 16GB"
  columns={['Workload', 'Before', 'After']}
  rows={[['Cold start', '2.1s', '0.4s']]}
  highlight={2}
/>

<CodeExcerpt file="src/wal/ring.ts" title="Batching">
  ```ts // code ```
</CodeExcerpt>

<Callout label="NOTE">A lesson learned.</Callout>
````

Every fenced code block gets **Catppuccin Latte (light) or Mocha (dark)** highlighting and a **COPY_CODE** button. The full example is `data/projects/jarvis-voice-assistant.mdx`.

### Writing: `data/writing/<slug>.mdx`

- **Index (`/writing`)** has a search box (title, summary, tags), a tag filter and an RSS link.
- Each **post** gets:
  - a computed **reading time**;
  - an **ON_THIS_PAGE table of contents**, built automatically from your `##` and `###` headings (it appears when there are 2 or more). Each heading also gets a hover link icon that copies a link to that section;
  - up to three **RELATED_POSTS**, picked by shared topic tags (so tag posts well);
  - SHARE, copy-code, and older/newer links;
  - `BlogPosting` structured data.
- Set `canonicalUrl` if the post was first published elsewhere, and `updated` when you revise it.
- Posts feed **`/rss.xml`** automatically.

### Digital garden: `data/garden/<slug>.mdx`

- `kind` is `snippet`, `experiment` or `til`, and `language` drives syntax highlighting.
- **`preview`** (frontmatter) is the short code shown on cards, highlighted at build time. The MDX body is the longer write-up.
- **Index (`/garden`)** has filters by language and tag. Entries feed **`/garden.xml`**.

### Workshops: `data/workshops.ts` (+ optional `data/workshops/<slug>.mdx`)

- Metadata (audience, duration, level, topics) and `resources` go in `workshops.ts`.
- Resource files go in `public/resources/` and are referenced by path. `pdf` and `zip` files download; `repo` and `link` open in a new tab.
- The page body is optional, in `data/workshops/<slug>.mdx`, with the same components as projects.
- **TODO:** the sample's resource files don't exist, so those links 404 until you add real files.

### Speaking: `data/speaking.ts`

- Fields: `role` (Speaker, Panelist, Moderator, MC or Host), `abstract`, `slides`, `recording`, extra `links`, and `image` (shown greyscale, with a caption).
- The **featured** talk's image becomes the photo on the home SPEAKING column.
- The sample image is `public/images/sample-talk.svg`. Delete it once you've replaced it.

### About (`/about`): `data/about.ts`

- **`bio`**: paragraphs, set in Inter.
- **`photo`**: see the TODO about the cutout below.
- **`highlights`**: accent callouts under the bio.
- **`timeline`**: rendered as a git-log style list.
  - `kind` is `work`, `wil`, `community`, `education`, `award` or `other`.
  - `end: null` means **ongoing** ("— NOW"). Leaving `end` out means **a one-off** (just the year).
- **`education`**.
- Community and skills are reused from their own files. The CV button appears once `site.cv` is set.
- The terminal's `git log` prints this timeline.

### Community: `data/community.ts`

Each role takes `code` (the short blue label) and `featured` (blue square), plus optional `start`, `end`, `summary` and `url`. The roles show on home, `/about` and `/community`.

### Skills: `data/skills.ts`

Each group holds a list of skills, and `featured: true` makes a skill a blue "core" chip. **The current list is my guess.** Every group is `draft: true`, so the matrix is hidden in production until you confirm it.

### Uses, Now, Contact, Colophon

- **`/uses`**: groups of items, each with an optional `note` and `url`.
- **`/now`**: entries plus `lastUpdated`. Bump the date when you edit: visitors see "N days ago", and a STALE? mark after 90 days.
- **`/contact`**: built from `site.ts`. It shows the email (click to copy, plus a COMPOSE button), socials, the CV, and PGP (once a fingerprint is set).
- **`/colophon`**: `data/colophon.ts`. The changelog is `changelog` in the same file: add an entry (`date`, `text`, optional `url`) at the top for each update you want listed.

### Site-wide settings: `data/site.ts`

| Setting           | Controls                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------- |
| `status`          | Hero badge (`enabled: false` hides it)                                                       |
| `socials`         | Hero row, contact page, `rel="me"`. Socials sharing a `handle` are grouped                   |
| `email`           | Footer/hero/contact copy buttons, terminal `email`, security.txt                             |
| `pgp.fingerprint` | Footer `PGP: 0x…` copy button, contact page, terminal `pgp`. Put the key at `public/pgp.asc` |
| `cv`              | Every DOWNLOAD_CV button (hidden while `null`)                                               |
| `nav`             | Header + mobile menu                                                                         |
| `cta`             | Closing block on home + contact intro                                                        |
| `repo`            | "view source" in palette + colophon                                                          |

---

## 3. Navigating like a terminal

| Feature                | How                                                                                                                                                                                                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Command palette**    | **⌘K / Ctrl+K** or **/**. Type to fuzzy-search every project, post, snippet, talk and workshop, plus pages. Start with **`>`** for commands (theme, effects, copy email/PGP, CV, terminal, shortcuts) and FUN eggs                                                             |
| **Keyboard shortcuts** | `g` then `h` (home), `p` (projects), `w` (writing), `s` (speaking), `k` (workshops), `d` (garden), `a` (about), `c` (contact) or `u` (uses). Also `t` (theme), `` ` `` (terminal) and `?` (help). They're ignored while typing, and you can switch them off in the `?` overlay |
| **Terminal**           | `` ` `` opens a docked drawer, and `/terminal` is full-page. Tab completes, ↑/↓ walks history, Ctrl+L clears, Ctrl+C cancels and Esc closes. On phones, tap the quick-command chips                                                                                            |
| **Virtual filesystem** | `~/about.md`, `contact.txt`, `now.md`, `skills.txt`, `uses.md`, and `projects/`, `writing/`, `garden/`, `speaking/`, `workshops/`. Use `ls -a` to see the dotfiles. `open <file>` jumps to that page                                                                           |
| **Commands**           | `help`, `man <cmd>`, `whoami`, `projects`, `writing`, `talks`, `search <q>`, `neofetch`, `git log`, `theme dark`, `effects off`, `cowsay`, `fortune`, `achievements`, `base64 -d`, `uptime`, `random`… plus hidden ones (see eggs)                                             |
| **Add a command**      | Static output: add it to `data/terminal.ts` → `commands`. Logic: add a handler in `src/terminal/commands.ts` (a unit test fails if a handler lacks help text)                                                                                                                  |

**Theme & effects:** both are in the footer (THEME / EFFECTS) and the palette, and both are remembered. **EFFECTS: OFF** (or your OS reduced-motion setting) turns off all animation: the boot, typewriter, page wipe, reveals and every animated egg.

---

## 4. Boot sequence

- **When it plays:** once per browser session, on the first visit to `/`, only when effects are on and reduced motion is off.
- **Skip it** with any key, a click, or the "press any key to skip" button.
- **URL switches:** `/?boot=1` replays it, and `/?boot=0` never shows it.
- **The sequence:** BIOS lines, then the handwritten logo video on black, then the outro, then a scanline reveal of the page.
- **Editing it:** the lines, their timings, the outro and the skip hint are in `data/boot.ts`.
- **When the boot doesn't play:** the hero logo "writes itself" with a left-to-right wipe, once per session.

---

## 5. Easter eggs (all copy in `data/eggs.ts`)

| Egg                 | Trigger                                                                                                                                                                                                                 |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Konami code**     | ↑↑↓↓←→←→BA anywhere (not while typing). You get matrix rain in the brand blue and a toast, and it **unlocks hidden themes**: ⌘K → `>phosphor` / `>amber` / `>default`                                                   |
| **Rocket**          | Click the header logo 5× quickly. An ASCII rocket counts down and the page lifts off. Also ⌘K → "launch rocket"                                                                                                         |
| **Console banner**  | Open DevTools → Console                                                                                                                                                                                                 |
| **CRT flicker**     | Toggle the theme with effects on                                                                                                                                                                                        |
| **Tab title**       | Switch tabs: the title becomes `come back! ▮`                                                                                                                                                                           |
| **Screensaver**     | 60s idle (`screensaver.idleSeconds`). Any input dismisses it. Also ⌘K → "screensaver"                                                                                                                                   |
| **Terminal pranks** | `sudo`, `sudo make me a sandwich`, `rm -rf /`, `vim` (escape with `:q`), `nano`, `emacs`, `hack`, `nmap`, `ping`, `ssh`, `sl`, `matrix`, `launch`, `coffee`, `42`, plus typos, which get "did you mean…"                |
| **404**             | Any missing URL gives a terminal-style error with fuzzy "Did you mean" suggestions                                                                                                                                      |
| **/hire-me**        | A wink, then a redirect to /contact                                                                                                                                                                                     |
| **Achievements**    | `achievements` in the terminal, or the hidden `/achievements` page (⌘K → FUN), shows which of the 22 secrets you've found (stored per browser). Add one in `data/eggs.ts`, then call `unlock('<id>')` where it triggers |
| **Footer extras**   | Uptime counter (from `site.uptimeSince`), a `$ fortune` line that rerolls on click, a glitch when hovering the photo, and a block cursor in the Konami themes                                                           |

### The mini-CTF (spoilers)

1. **Console:** "the robots know where to start".
2. **`/robots.txt`:** points to `/humans.txt`.
3. **`/humans.txt`:** points to `/.well-known/`.
4. **`/.well-known/security.txt`:** points to the terminal's `~/.secrets` (`ls -a`).
5. **`cat ~/.secrets`:** prints a base64 string, which you decode with `base64 -d <string>` in the same terminal.
6. **Submit** `flag{educate_and_inspire_0x0000FF}` at **`/flag`**.

**Changing the flag:**

1. Run the command below to print the new hash and clue:
   ```sh
   node -e 'const f="flag{your_new_flag}";const c=require("crypto");console.log(c.createHash("sha256").update(f).digest("hex"));console.log(Buffer.from("well done, hacker. the flag is "+f+" -> submit it at /flag").toString("base64"))'

   ```
2. Put the hash in `eggs.ts → ctf.flagHash`.
3. Put the base64 line in `terminal.ts → secrets`.

Only the hash ships, so viewing the source doesn't give the flag away.

---

## 6. What to add (checklist)

The full list, with templates, is at the bottom of [`data/README.md`](data/README.md). The short version:

- **Files:**
  - `public/pgp.asc` plus the fingerprint, then `public/liam-dsouza-cv.pdf` plus `site.cv`.
  - The B&W cutout photo, replacing `src/assets/hero-placeholder.*`.
- **Confirm:** the socials and the status badge.
- **Replace every `[SAMPLE]` entry:**
  - projects, posts, garden, talks (and their image), workshops (and their files);
  - timeline, education, highlights, uses, skills;
  - the sample community role.

A quick way to find them all: `grep -rn "SAMPLE\|TODO(Liam)" data/`.
