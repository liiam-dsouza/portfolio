// Published projects as the production build sees them, read straight from the MDX frontmatter
// (the e2e runner can't import the Vite data barrel).
import { readFileSync, readdirSync } from 'node:fs'

const dir = new URL('../../data/projects/', import.meta.url)
const flag = (fm: string, key: string) => new RegExp(`^${key}:\\s*true\\s*$`, 'm').test(fm)

export const projects = readdirSync(dir)
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => /^---\n([\s\S]*?)\n---/.exec(readFileSync(new URL(f, dir), 'utf8'))?.[1] ?? '')
  .map((fm) => ({ featured: flag(fm, 'featured'), draft: flag(fm, 'draft') }))
