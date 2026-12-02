/**
 * Zod schemas for everything in /data. Avoid .default()/.transform(): the client uses the raw
 * data (validation runs at build), so parsed and raw values must be identical.
 * Every data module and every MDX
 * frontmatter block is validated by `data/index.ts` at build time; an invalid
 * entry fails the build with the file path and field name.
 */
import { z } from 'zod'

const isoDate = z.iso.date({ message: 'must be an ISO date like 2026-04-14' })
const path = z.string().startsWith('/', { message: 'must be a site path starting with /' })
const url = z.url()
const href = z.union([url, path])

/* ---------- site.ts ---------- */
export const socialSchema = z.object({
  id: z.enum(['linkedin', 'github', 'instagram', 'x', 'mastodon', 'bluesky', 'youtube']),
  url,
  /** Shown text, e.g. "/liiam-dsouza". */
  handle: z.string(),
})

export const navItemSchema = z.object({ label: z.string(), to: path })

export const siteSchema = z.object({
  name: z.string(),
  handle: z.string(),
  domain: z.string(),
  url,
  tagline: z.string(),
  description: z.string(),
  email: z.email(),
  /** null until supplied: footer hides the item in production. */
  pgp: z.object({
    fingerprint: z
      .string()
      .regex(/^[0-9A-F ]{40,50}$/i, 'must be a 40-hex-char fingerprint')
      .nullable(),
    publicKeyPath: path,
  }),
  socials: z.array(socialSchema),
  status: z.object({ enabled: z.boolean(), label: z.string() }),
  /** null until supplied: CV buttons hide in production. */
  cv: path.nullable(),
  repo: url.optional(),
  /** Footer and terminal `uptime` count from this date. */
  uptimeSince: isoDate,
  nav: z.array(navItemSchema),
  /** Footer site map: columns of links. href is a site path (/about, /rss.xml) or a full URL. */
  footer: z.array(
    z.object({
      heading: z.string(),
      links: z.array(z.object({ label: z.string(), href: z.union([path, url]) })),
    }),
  ),
  analytics: z.object({ provider: z.enum(['plausible', 'umami']).nullable(), domain: z.string().optional() }),
  seo: z.object({ titleTemplate: z.string(), ogImage: path.optional() }),
  theme: z.object({ default: z.enum(['system', 'light', 'dark']) }),
  cta: z.object({ heading: z.string(), body: z.string() }),
})

/* ---------- about.ts ---------- */
export const timelineItemSchema = z.object({
  start: isoDate,
  end: isoDate.nullable().optional(),
  title: z.string(),
  org: z.string(),
  kind: z.enum(['work', 'wil', 'community', 'education', 'award', 'other']),
  summary: z.string().optional(),
  url: url.optional(),
  draft: z.boolean().optional(),
})

export const aboutSchema = z.object({
  bio: z.array(z.string()).min(1),
  photo: z.object({ src: z.string(), alt: z.string(), placeholder: z.boolean().optional() }).optional(),
  timeline: z.array(timelineItemSchema),
  education: z.array(
    z.object({
      institution: z.string(),
      qualification: z.string(),
      start: isoDate,
      end: isoDate.optional(),
      notes: z.string().optional(),
      draft: z.boolean().optional(),
    }),
  ),
  /** Short facts shown as accent callouts on /about. */
  highlights: z.array(z.object({ text: z.string(), draft: z.boolean().optional() })),
})

/* ---------- community.ts ---------- */
export const communityRoleSchema = z.object({
  org: z.string(),
  role: z.string(),
  /** Short code shown on the tile, e.g. "ACS_QLD_EPC". */
  code: z.string(),
  start: isoDate.optional(),
  end: isoDate.nullable().optional(),
  summary: z.string().optional(),
  url: url.optional(),
  featured: z.boolean().optional(),
  draft: z.boolean().optional(),
})

/* ---------- skills.ts ---------- */
export const skillGroupSchema = z.object({
  name: z.string(),
  skills: z.array(z.object({ name: z.string(), featured: z.boolean().optional() })).min(1),
  draft: z.boolean().optional(),
})

/* ---------- speaking.ts ---------- */
export const linkSchema = z.object({ label: z.string(), href })

export const talkSchema = z.object({
  event: z.string(),
  talkTitle: z.string(),
  date: isoDate,
  location: z.string().optional(),
  role: z.enum(['Speaker', 'Panelist', 'Moderator', 'MC', 'Host']),
  abstract: z.string().optional(),
  image: z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }).optional(),
  slides: href.optional(),
  recording: href.optional(),
  links: z.array(linkSchema).optional(),
  featured: z.boolean().optional(),
  draft: z.boolean().optional(),
})

/* ---------- workshops.ts ---------- */
export const resourceSchema = z.object({
  label: z.string(),
  path: href,
  type: z.enum(['pdf', 'zip', 'repo', 'link']),
  size: z.string().optional(),
})

export const workshopSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/, 'slug must be kebab-case'),
  title: z.string(),
  summary: z.string(),
  date: isoDate.optional(),
  audience: z.string().optional(),
  duration: z.string().optional(),
  level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  topics: z.array(z.string()),
  resources: z.array(resourceSchema),
  featured: z.boolean().optional(),
  draft: z.boolean().optional(),
})

/* ---------- uses.ts ---------- */
export const usesGroupSchema = z.object({
  name: z.string(),
  items: z.array(z.object({ name: z.string(), note: z.string().optional(), url: url.optional() })),
  draft: z.boolean().optional(),
})

/* ---------- now.ts ---------- */
export const nowSchema = z.object({
  lastUpdated: isoDate,
  entries: z.array(z.object({ label: z.string(), text: z.string() })),
})

/* ---------- colophon.ts ---------- */
export const colophonSchema = z.object({
  intro: z.array(z.string()),
  stack: z.array(z.object({ label: z.string(), value: z.string(), url: url.optional() })),
  /** Hand-picked site updates, newest first. Empty hides the section. */
  changelog: z.array(z.object({ date: isoDate, text: z.string(), url: href.optional() })),
})

/* ---------- terminal.ts / eggs.ts / boot.ts (filled out in P4/P5) ---------- */
const lines = z.union([z.string(), z.array(z.string())])

export const terminalSchema = z.object({
  prompt: z.string(),
  motd: z.array(z.string()),
  /** Lines cycled by the home terminal strip. */
  whoami: z.array(z.string()).min(1),
  fortunes: z.array(z.string()).min(1),
  aliases: z.record(z.string(), z.string()),
  /** Tap-to-run chips on touch screens. */
  quick: z.array(z.string()),
  neofetch: z.array(z.object({ label: z.string(), value: z.string() })),
  /**
   * Every command's help text. A command with `output` needs no code: it just prints those
   * lines. Commands without `output` are implemented in src/terminal/commands.ts.
   */
  commands: z.record(
    z.string(),
    z.object({
      description: z.string(),
      usage: z.string().optional(),
      output: lines.optional(),
      hidden: z.boolean().optional(),
    }),
  ),
  /** Copy used by built-in commands. `{x}` placeholders are filled in at runtime. */
  messages: z.record(z.string(), lines),
  /** Contents of ~/.secrets (P5 mini-CTF). */
  secrets: z.array(z.string()),
})

export const eggsSchema = z.object({
  notFound: z.object({ heading: z.string(), hint: z.string() }),
  /** Tab title while the tab is in the background. */
  blurTitle: z.string(),
  console: z.object({ banner: z.array(z.string()), message: z.string(), hint: z.string() }),
  konami: z.object({ toast: z.string() }),
  /** Hidden themes unlocked by the Konami code. */
  altThemes: z.array(z.object({ id: z.enum(['phosphor', 'amber']), label: z.string() })),
  rocket: z.object({ countdown: z.array(z.string()), art: z.array(z.string()), toast: z.string() }),
  screensaver: z.object({ idleSeconds: z.number().int().min(15), text: z.string() }),
  ctf: z.object({
    /** sha256 of the flag; the flag itself only appears (base64) in the terminal's ~/.secrets. */
    flagHash: z.string().regex(/^[0-9a-f]{64}$/),
    robots: z.array(z.string()),
    humans: z.array(z.string()),
    security: z.array(z.string()),
    intro: z.array(z.string()),
    success: z.array(z.string()),
    wrong: z.string(),
  }),
  hireMe: z.string(),
  achievements: z.array(z.object({ id: z.string(), label: z.string(), hint: z.string() })),
})

export const bootSchema = z.object({
  lines: z.array(
    z.object({
      text: z.string(),
      status: z.enum(['ok', 'pending', 'info']),
      delayMs: z.number().int().min(0),
    }),
  ),
  /** Shown after the logo video. */
  outro: z.array(z.string()),
  skipHint: z.string(),
})

/* ---------- MDX frontmatter ---------- */
export const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  /** Longer card text; falls back to summary. */
  description: z.string().optional(),
  date: isoDate,
  status: z.string().optional(),
  specNo: z.string().optional(),
  featured: z.boolean().optional(),
  order: z.number().optional(),
  coreMetric: z.object({ label: z.string(), value: z.string() }).optional(),
  tech: z.array(z.string()),
  repo: url.optional(),
  demo: url.optional(),
  tags: z.array(z.string()),
  cover: z.string().optional(),
  role: z.string().optional(),
  team: z.string().optional(),
  draft: z.boolean().optional(),
})

/**
 * Writing uses a fixed vocabulary so the tag filter stays short as posts are added.
 * Add a topic here only if several posts will use it; specific words (tool names etc.)
 * are already searchable through titles and summaries.
 */
export const postTopics = [
  'ai',
  'aerospace',
  'career',
  'cloud',
  'community',
  'hardware',
  'security',
  'software',
  'study',
  'tools',
  'web',
] as const
export const postTypes = ['guide', 'deep-dive', 'reflection', 'build-log', 'case-study', 'note'] as const

export const postSchema = z.object({
  title: z.string(),
  summary: z.string(),
  date: isoDate,
  updated: isoDate.optional(),
  /** What kind of post: shown as a badge and its own filter. */
  type: z.enum(postTypes, { message: `type must be one of: ${postTypes.join(', ')}` }),
  /** 1–3 broad topics from postTopics. */
  tags: z
    .array(
      z.enum(postTopics, { message: `tags must come from: ${postTopics.join(', ')} (see data/schema.ts)` }),
    )
    .min(1, 'add at least one topic tag')
    .max(3, 'use at most 3 topic tags'),
  cover: z.string().optional(),
  draft: z.boolean().optional(),
  canonicalUrl: url.optional(),
})

export const gardenSchema = z.object({
  title: z.string(),
  date: isoDate,
  tags: z.array(z.string()),
  language: z.string().optional(),
  kind: z.enum(['snippet', 'experiment', 'til']),
  /** Short code shown on cards (extension to the brief's schema). */
  preview: z.string().optional(),
  /** Generated at build time from `preview` (scripts/mdx.ts). Don't set by hand. */
  previewHtml: z.string().optional(),
  demo: url.optional(),
  repo: url.optional(),
  draft: z.boolean().optional(),
})

export type Social = z.infer<typeof socialSchema>
export type Site = z.infer<typeof siteSchema>
export type About = z.infer<typeof aboutSchema>
export type CommunityRole = z.infer<typeof communityRoleSchema>
export type SkillGroup = z.infer<typeof skillGroupSchema>
export type Talk = z.infer<typeof talkSchema>
export type Workshop = z.infer<typeof workshopSchema>
export type UsesGroup = z.infer<typeof usesGroupSchema>
export type Now = z.infer<typeof nowSchema>
export type Colophon = z.infer<typeof colophonSchema>
export type Terminal = z.infer<typeof terminalSchema>
export type Eggs = z.infer<typeof eggsSchema>
export type Boot = z.infer<typeof bootSchema>
export type ProjectMeta = z.infer<typeof projectSchema>
export type PostMeta = z.infer<typeof postSchema>
export type GardenMeta = z.infer<typeof gardenSchema>
