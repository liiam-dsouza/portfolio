/**
 * Typed, validated barrel for everything in /data. Pages import from '@data'.
 * Validation runs when this module loads, which happens during the SSG build,
 * so invalid content fails `pnpm build` with the file and field named.
 */
import type { z } from 'zod'
import * as s from './schema'
import siteRaw from './site'
import aboutRaw from './about'
import communityRaw from './community'
import skillsRaw from './skills'
import speakingRaw from './speaking'
import workshopsRaw from './workshops'
import usesRaw from './uses'
import nowRaw from './now'
import terminalRaw from './terminal'
import eggsRaw from './eggs'
import bootRaw from './boot'
import colophonRaw from './colophon'

export * from './schema'

/** Drafts (incl. all SAMPLE entries) show in dev, or in a build with VITE_SHOW_DRAFTS=1. */
export const showDrafts = import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === '1'

export function validate<T extends z.ZodType>(schema: T, value: unknown, file: string): z.output<T> {
  const r = schema.safeParse(value)
  if (r.success) return r.data
  const issues = r.error.issues.map((i) => `  → ${i.path.join('.') || '(root)'}: ${i.message}`)
  throw new Error(`Invalid content in ${file}:\n${issues.join('\n')}`)
}

const visible = <T extends { draft?: boolean }>(xs: T[]) => xs.filter((x) => showDrafts || !x.draft)
const byDateDesc = <T extends { date: string }>(a: T, b: T) => b.date.localeCompare(a.date)

export const site = validate(s.siteSchema, siteRaw, 'data/site.ts')
export const about = validate(s.aboutSchema, aboutRaw, 'data/about.ts')
export const community = visible(validate(s.communityRoleSchema.array(), communityRaw, 'data/community.ts'))
export const skills = visible(validate(s.skillGroupSchema.array(), skillsRaw, 'data/skills.ts'))
export const talks = visible(validate(s.talkSchema.array(), speakingRaw, 'data/speaking.ts')).sort(byDateDesc)
export const workshops = visible(validate(s.workshopSchema.array(), workshopsRaw, 'data/workshops.ts'))
export const uses = validate(s.usesGroupSchema.array(), usesRaw, 'data/uses.ts')
export const now = validate(s.nowSchema, nowRaw, 'data/now.ts')
export const terminal = validate(s.terminalSchema, terminalRaw, 'data/terminal.ts')
export const eggs = validate(s.eggsSchema, eggsRaw, 'data/eggs.ts')
export const boot = validate(s.bootSchema, bootRaw, 'data/boot.ts')
export const colophon = validate(s.colophonSchema, colophonRaw, 'data/colophon.ts')

/* ---------- MDX collections (slug = filename) ---------- */
// Metadata comes from a build-time index (scripts/mdx.ts); bodies load lazily per page.
import contentIndex from 'virtual:content-index'
import type { ComponentType } from 'react'

type Body = () => Promise<ComponentType<{ components?: Record<string, unknown> }>>
type Entry<M> = M & {
  slug: string
  file: string
  words: number
  headings: { depth: 2 | 3; text: string; id: string }[]
  body: Body
}

function collection<T extends z.ZodType>(
  entries: (typeof contentIndex)[keyof typeof contentIndex],
  bodies: Record<string, () => Promise<unknown>>,
  schema: T,
): Entry<z.output<T>>[] {
  return entries.map(({ file, slug, frontmatter, words, headings }) => ({
    ...(validate(schema, frontmatter, file) as z.output<T> & object),
    slug,
    file,
    words,
    headings,
    body: bodies[`./${file.replace(/^data\//, '')}`] as Body,
  }))
}

// import.meta.glob options must be inline literals (Vite reads them statically).
export const projects = visible(
  collection(
    contentIndex.projects,
    import.meta.glob('./projects/*.mdx', { import: 'default' }),
    s.projectSchema,
  ),
).sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || byDateDesc(a, b))

export const posts = visible(
  collection(contentIndex.writing, import.meta.glob('./writing/*.mdx', { import: 'default' }), s.postSchema),
)
  .map((p) => ({ ...p, readingMinutes: Math.max(1, Math.round(p.words / 230)) }))
  .sort(byDateDesc)

export const garden = visible(
  collection(contentIndex.garden, import.meta.glob('./garden/*.mdx', { import: 'default' }), s.gardenSchema),
).sort(byDateDesc)

/** Optional long-form body for a workshop: data/workshops/<slug>.mdx */
const workshopBodies = import.meta.glob('./workshops/*.mdx', { import: 'default' })
export const workshopBody = (slug: string) => workshopBodies[`./workshops/${slug}.mdx`] as Body | undefined

export const featuredProjects = (n = 3) => {
  const f = projects.filter((p) => p.featured)
  return (f.length ? f : projects).slice(0, n)
}

/** Previous/next neighbours in a list (by slug). */
export function neighbours<T extends { slug: string }>(list: T[], slug: string) {
  const i = list.findIndex((x) => x.slug === slug)
  return { prev: i > 0 ? list[i - 1] : undefined, next: i >= 0 ? list[i + 1] : undefined }
}

export type Project = (typeof projects)[number]
export type Post = (typeof posts)[number]
export type GardenEntry = (typeof garden)[number]
