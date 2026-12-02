/** Virtual filesystem generated from /data. `~` is the root. */
import {
  about,
  community,
  garden,
  now,
  posts,
  projects,
  site,
  skills,
  talks,
  terminal,
  uses,
  workshops,
} from '@data'

export type FsFile = { kind: 'file'; content: string[]; route?: string }
export type FsDir = { kind: 'dir'; children: Record<string, FsNode> }
export type FsNode = FsFile | FsDir

const file = (content: string[], route?: string): FsFile => ({ kind: 'file', content, route })
const dir = (children: Record<string, FsNode>): FsDir => ({ kind: 'dir', children })
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function buildFs(): FsDir {
  return dir({
    'about.md': file(
      [
        `# ${site.name}`,
        '',
        ...about.bio,
        ...(about.highlights.length ? ['', ...about.highlights.map((h) => `- ${h.text}`)] : []),
        ...(community.length ? ['', '## community', ...community.map((c) => `- ${c.role}, ${c.org}`)] : []),
      ],
      '/about',
    ),
    'contact.txt': file(
      [
        `email: ${site.email}`,
        ...site.socials.map((s) => `${s.id}: ${s.url}`),
        ...(site.pgp.fingerprint ? [`pgp: ${site.pgp.fingerprint}`] : []),
      ],
      '/contact',
    ),
    'now.md': file(
      [`# now (updated ${now.lastUpdated})`, '', ...now.entries.map((e) => `${e.label}: ${e.text}`)],
      '/now',
    ),
    'skills.txt': file(skills.flatMap((g) => [`[${g.name}]`, '  ' + g.skills.map((s) => s.name).join(', ')])),
    'uses.md': file(
      uses.length
        ? uses.flatMap((g) => [
            `## ${g.name}`,
            ...g.items.map((i) => `- ${i.name}${i.note ? ` (${i.note})` : ''}`),
          ])
        : ['(coming soon)'],
      '/uses',
    ),
    projects: dir(
      Object.fromEntries(
        projects.map((p) => [
          `${p.slug}.md`,
          file(
            [
              `# ${p.title}`,
              p.summary,
              '',
              `tech: ${p.tech.join(', ')}`,
              ...(p.repo ? [`repo: ${p.repo}`] : []),
              '',
              `→ open projects/${p.slug}.md`,
            ],
            `/projects/${p.slug}`,
          ),
        ]),
      ),
    ),
    writing: dir(
      Object.fromEntries(
        posts.map((p) => [
          `${p.slug}.md`,
          file(
            [
              `# ${p.title}`,
              `${p.date} // ${p.readingMinutes} min read`,
              '',
              p.summary,
              ...(p.headings.length
                ? ['', 'contents:', ...p.headings.map((h) => `${h.depth === 3 ? '    ' : '  '}- ${h.text}`)]
                : []),
              '',
              `→ open writing/${p.slug}.md`,
            ],
            `/writing/${p.slug}`,
          ),
        ]),
      ),
    ),
    garden: dir(
      Object.fromEntries(
        garden.map((g) => [
          `${g.slug}.md`,
          file(
            [
              `# ${g.title}`,
              `${g.kind}${g.language ? ` // ${g.language}` : ''}`,
              '',
              ...(g.preview?.trimEnd().split('\n') ?? []),
            ],
            `/garden/${g.slug}`,
          ),
        ]),
      ),
    ),
    speaking: dir(
      Object.fromEntries(
        talks.map((t) => [
          `${t.date}-${slug(t.event)}.md`,
          file(
            [
              `# ${t.talkTitle}`,
              `${t.event} // ${t.role} // ${t.date}`,
              ...(t.abstract ? ['', t.abstract] : []),
            ],
            '/speaking',
          ),
        ]),
      ),
    ),
    workshops: dir(
      Object.fromEntries(
        workshops.map((w) => [
          `${w.slug}.md`,
          file(
            [`# ${w.title}`, w.summary, '', ...w.resources.map((r) => `- ${r.label}: ${r.path}`)],
            `/workshops/${w.slug}`,
          ),
        ]),
      ),
    ),
    '.secrets': file(terminal.secrets),
  })
}

/** Resolve a path against cwd (segments under ~). Returns segments, or null if it escapes the tree. */
export function resolvePath(cwd: string[], input = ''): string[] {
  const start = input.startsWith('/') || input.startsWith('~') ? [] : [...cwd]
  for (const part of input.replace(/^~\/?|^\/(home\/liam\/?)?/, '').split('/')) {
    if (!part || part === '.') continue
    if (part === '..') start.pop()
    else start.push(part)
  }
  return start
}

export function lookup(root: FsDir, path: string[]): FsNode | undefined {
  let node: FsNode = root
  for (const part of path) {
    if (node.kind !== 'dir') return undefined
    const next: FsNode | undefined = node.children[part]
    if (!next) return undefined
    node = next
  }
  return node
}

export const displayPath = (path: string[]) => (path.length ? `~/${path.join('/')}` : '~')
