# /data: all site content

Everything the site shows comes from this folder. Pages read it through `data/index.ts`, which validates every file against `data/schema.ts` at build time. If something is wrong, `pnpm build` (and `pnpm dev`) stops with a message like:

```
Invalid content in data/projects/my-thing.mdx:
  → date: must be an ISO date like 2026-04-14
```

**Rules**

- Dates are ISO strings, `YYYY-MM-DD`.
- `draft: true` hides an entry in production builds. It still shows in `pnpm dev` and in `pnpm preview:samples`.
- MDX slugs come from the filename: `data/projects/my-thing.mdx` → `/projects/my-thing`.
- Optional fields can be left out. Modules on the home page hide themselves when they have nothing to show.
- Every entry titled `[SAMPLE]` is placeholder content. Replace or delete it before launch.
- `TODO(Liam)` comments mark values only Liam can supply.

---

## Add a project: `data/projects/<slug>.mdx`

**Use `data/projects/property-tycoon-rl.mdx` as the template.** Every project follows the same five
numbered sections, so the spec-sheet pages read consistently (PawPedia and the VS Code configuration
follow it too):

| Section                       | What goes in it                                                                                                              |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `1.0 Overview`                | What it is, who it's for, why it was hard or interesting, and **your role** if it was a team project. A screenshot or two.   |
| `2.0 Architecture`            | A `<Diagram>` (text or image) of how the pieces connect, then one bullet per component.                                      |
| `3.0 Decisions & trade-offs`  | 3–6 `<Decision>`s: what you chose (`design`) and why, including what it cost (`rationale`).                                  |
| `4.0 Results`                 | Real, measured numbers in `<Benchmarks>` tables, screenshots, and a `LESSON` (and optionally `WHAT I'D CHANGE`) `<Callout>`. |
| `5.0 Implementation excerpts` | 1–2 short `<CodeExcerpt>`s of real code (15–30 lines), each with a sentence on why it matters.                               |

```mdx
---
title: My Project
summary: One-line description shown under the title
description: Two or three sentences for the home card (optional; falls back to summary)
date: 2026-04-14
status: PRODUCTION // ACTIVE # optional badge; only if true
specNo: SPEC-004 # optional
featured: true # show in SELECTED PROJECTS on home
order: 1 # optional; lower comes first
coreMetric: # optional; real, measured numbers only
  label: LATENCY
  value: p95 < 80ms on a Pi 4
tech: [TypeScript, React]
tags: [web]
role: Solo # or your part in a team project
team: CAB302 student team # optional
repo: https://github.com/liiam-dsouza/my-project # optional; must be the repository, not your profile
demo: https://example.com # optional
draft: false
---

<Section n="1.0" title="Overview">
What it is and why it matters.

<Diagram caption="FIG 01 // SCREENSHOT" src="/images/projects/my-project/screen.webp" alt="Describe what the image shows" />
</Section>

<Section n="2.0" title="Architecture">
<Diagram caption="FIG 02 // HOW IT FITS TOGETHER">
~~~text
client ──▶ api ──▶ database
~~~
</Diagram>
</Section>

<Section n="3.0" title="Decisions & trade-offs">
<Decisions>
  <Decision n="3.1" title="What you decided" design="What you built" rationale="Why, and what it cost" />
</Decisions>
</Section>

<Section n="4.0" title="Results">
<Benchmarks caption="WHAT WAS MEASURED" columns={['Metric', 'Before', 'After']} rows={[['Cold start', '4.2 min', '34 s']]} highlight={2} />

<Callout label="LESSON">What you learned.</Callout>
</Section>

<Section n="5.0" title="Implementation excerpts">
<CodeExcerpt file="src/path/to/file.ts" title="What this shows">
~~~ts
// 15–30 lines of real code
~~~
</CodeExcerpt>
</Section>
```

Images go in `public/images/projects/<slug>/` (WebP, about 1600 px wide).

## Add a blog post: `data/writing/<slug>.mdx`

```mdx
---
title: My Post
summary: One-line summary for lists and SEO
date: 2026-04-14
updated: 2026-05-01 # optional
type: guide # one type, see below
tags: [web, community] # 1–3 topics, see below
canonicalUrl: https://... # optional, if cross-posted
draft: false
---

Post body. Reading time is computed automatically.
```

**Types and topics are a fixed list** (in `data/schema.ts`), so the filters on `/writing` stay short as you
publish more. Anything else fails the build with the allowed values listed. Specific words (tool names, events)
don't need tags: search already covers titles and summaries.

| `type`       | Use for                                                       |
| ------------ | ------------------------------------------------------------- |
| `guide`      | Step-by-step how-tos and learning paths                       |
| `deep-dive`  | Technical explanations of something you built or investigated |
| `reflection` | Year-in-review posts, lessons learned, personal pieces        |
| `build-log`  | Hardware or project builds told in stages                     |
| `case-study` | Academic or archived analytical pieces                        |
| `note`       | Short, regular updates (e.g. monthly "what I'm learning")     |

| Topic (`tags`) | Covers                                      |
| -------------- | ------------------------------------------- |
| `ai`           | AI tools, models, agents                    |
| `aerospace`    | Rocketry, UAVs, flight                      |
| `career`       | Placements, jobs, professional skills       |
| `cloud`        | AWS, deployment, infrastructure             |
| `community`    | Events, societies, speaking, leadership     |
| `hardware`     | Raspberry Pi, electronics, homelab hardware |
| `security`     | Cryptography, CTFs, security practice       |
| `software`     | Software engineering, architecture, testing |
| `study`        | Learning, uni life, study techniques        |
| `tools`        | Terminal, Git, editors, dotfiles            |
| `web`          | Web development                             |

To add a new topic, add it to `postTopics` in `data/schema.ts`, but only if several posts will use it.

## Add a garden snippet: `data/garden/<slug>.mdx`

````mdx
---
title: Debounce in five lines
date: 2026-04-14
tags: [typescript]
language: ts
kind: snippet # snippet | experiment | til
preview: | # short code shown on cards (optional)
  const debounce = (fn, ms) => { ... }
repo: https://... # optional
draft: false
---

Longer notes, with full code blocks:

```ts
// ...
```
````

## Add a talk: entry in `data/speaking.ts`

```ts
{
  event: 'Event Name 2026',
  talkTitle: 'Talk title',
  date: '2026-05-20',
  location: 'Brisbane',                 // optional
  role: 'Speaker',                      // Speaker | Panelist | Moderator | MC | Host
  abstract: '...',                      // optional
  image: { src: '/images/talks/x.webp', alt: 'Liam presenting on stage', caption: 'STAGE // EVENT' }, // optional
  slides: '/resources/x-slides.pdf',    // optional: site path or URL
  recording: 'https://youtube.com/...', // optional
  featured: true,                       // optional: its image becomes the home SPEAKING image
},
```

## Add a workshop: entry in `data/workshops.ts`

The page body (P3) goes in `data/workshops/<slug>.mdx`. Files go in `public/resources/`.

```ts
{
  slug: 'intro-to-n8n',
  title: 'Intro to n8n',
  summary: 'One or two sentences.',
  date: '2026-03-10',            // optional
  audience: 'Students',          // optional
  duration: '2h',                // optional
  level: 'beginner',             // optional: beginner | intermediate | advanced
  topics: ['automation'],
  resources: [
    { label: 'WORKSHOP-GUIDE.PDF', path: '/resources/intro-to-n8n-guide.pdf', type: 'pdf', size: '1.2 MB' },
    { label: 'STARTER-REPO', path: 'https://github.com/...', type: 'repo' },
  ],
  featured: true,                // becomes the WORKSHOP INTENSIVE card on home
},
```

## Add to your about page: `data/about.ts`

```ts
highlights: [{ text: 'Won X at Y (2026)' }],
timeline: [
  // kind: work | wil | community | education | award | other
  // end: null = ongoing ("— NOW"); leave end out for a one-off (just the year)
  { start: '2026-07-01', end: null, title: 'Software Engineer (WIL)', org: 'Company', kind: 'wil', summary: 'One line.', url: 'https://…' },
],
education: [
  { institution: 'Queensland University of Technology', qualification: 'Bachelor of …', start: '2023-02-01', end: '2027-12-01', notes: 'optional' },
],
```

## Add to /uses: `data/uses.ts`

```ts
{ name: 'Hardware', items: [{ name: 'Raspberry Pi 4', note: 'homelab node', url: 'https://…' }] },
```

## Add a community role: entry in `data/community.ts`

```ts
{ org: 'Organisation', role: 'Your role', code: 'SHORT_CODE', start: '2025-02-01', summary: '...', url: 'https://...' },
```

## Other files

| File          | What's in it                                                                                              |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| `site.ts`     | Name, tagline, email, PGP, socials, nav, status badge, CV path, analytics flag, SEO defaults, closing CTA |
| `about.ts`    | Bio paragraphs, photo, timeline (incl. WIL placement), education, highlights                              |
| `skills.ts`   | Skill groups. `featured: true` renders as a blue chip                                                     |
| `now.ts`      | "Now" entries and `lastUpdated`                                                                           |
| `uses.ts`     | Hardware, software, dotfiles groups                                                                       |
| `terminal.ts` | Prompt, whoami lines for the home strip, motd, fortunes, aliases                                          |
| `eggs.ts`     | Easter-egg and 404 copy                                                                                   |
| `boot.ts`     | Boot-sequence lines and timings                                                                           |

## Checklist: real content to add (`TODO(Liam)`)

- [ ] PGP fingerprint (`site.ts`) and `public/pgp.asc`
- [ ] CV at `public/liam-dsouza-cv.pdf`, then set `site.cv`
- [ ] Transparent B&W cutout photo (replaces `src/assets/hero-placeholder.*`)
- [ ] Confirm social handles and the open-to-work status badge
- [ ] Real skills in `skills.ts` (the current list is a SAMPLE starter; groups are `draft: true` so the matrix is hidden in production until you confirm)
- [ ] Bio, timeline, education in `about.ts`
- [ ] Projects. Candidates: JARVIS n8n voice assistant, Lanius rocketry, UAV ground control dashboard, homelab + dotfiles, headless Pi audio build
- [ ] Posts, talks, workshops (+ files in `public/resources/`), garden snippets
- [ ] Community role dates, summaries and links
- [ ] Timeline (incl. WIL placement), education and highlights in `about.ts` (SAMPLE entries show what each looks like)
- [ ] Uses groups in `uses.ts`; delete the sample community role and `public/images/sample-talk.svg`
- [ ] Delete every `[SAMPLE]` entry (`grep -rn "SAMPLE\|TODO(Liam)" data/`)

## Add a terminal command: `data/terminal.ts`

A command with static output needs no code:

```ts
commands: {
  // …
  hello: { description: 'say hi', output: ['hi there 👋'] },
}
```

Commands that need logic get a handler in `src/terminal/commands.ts` (same key). Their copy lives in
`messages`, so wording changes stay in this folder. `hidden: true` keeps a command out of `help`.
