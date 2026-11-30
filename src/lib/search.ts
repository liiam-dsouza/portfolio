/** Fuzzy search across all content (palette + terminal `search`). Index is built once, on first use. */
import Fuse from 'fuse.js'
import { garden, posts, projects, talks, workshops } from '@data'

export type Doc = {
  kind: 'project' | 'post' | 'snippet' | 'talk' | 'workshop'
  title: string
  text: string
  route: string
}

const docs: Doc[] = [
  ...projects.map((p) => ({
    kind: 'project' as const,
    title: p.title,
    text: [p.summary, ...p.tech, ...p.tags].join(' '),
    route: `/projects/${p.slug}`,
  })),
  ...posts.map((p) => ({
    kind: 'post' as const,
    title: p.title,
    text: [p.summary, ...p.tags].join(' '),
    route: `/writing/${p.slug}`,
  })),
  ...garden.map((g) => ({
    kind: 'snippet' as const,
    title: g.title,
    text: [g.kind, g.language ?? '', ...g.tags].join(' '),
    route: `/garden/${g.slug}`,
  })),
  ...talks.map((t) => ({
    kind: 'talk' as const,
    title: t.talkTitle,
    text: [t.event, t.role, t.abstract ?? ''].join(' '),
    route: '/speaking',
  })),
  ...workshops.map((w) => ({
    kind: 'workshop' as const,
    title: w.title,
    text: [w.summary, ...w.topics].join(' '),
    route: `/workshops/${w.slug}`,
  })),
]

let fuse: Fuse<Doc> | undefined
export function search(q: string, limit = 8): Doc[] {
  fuse ??= new Fuse(docs, {
    keys: [{ name: 'title', weight: 2 }, 'text', 'kind'],
    threshold: 0.4,
    ignoreLocation: true,
  })
  return q.trim() ? fuse.search(q.trim(), { limit }).map((r) => r.item) : []
}
