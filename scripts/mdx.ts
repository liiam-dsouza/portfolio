/**
 * MDX pipeline: frontmatter export + Shiki (Catppuccin Latte/Mocha, dual-theme CSS vars).
 * The same highlighter turns a garden entry's `preview` frontmatter into `previewHtml` at
 * compile time, so no highlighter ships to the browser.
 */
import mdx from '@mdx-js/rollup'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import rehypeShikiFromHighlighter from '@shikijs/rehype/core'
import { createHighlighter, type BundledLanguage } from 'shiki'
import { parse as parseYaml } from 'yaml'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'

export const shikiThemes = { light: 'catppuccin-latte', dark: 'catppuccin-mocha' } as const
// Extend if a post or snippet uses another language (unknown ones render as plain text).
const langs: BundledLanguage[] = [
  'ts',
  'tsx',
  'js',
  'jsx',
  'json',
  'py',
  'sh',
  'bash',
  'zsh',
  'yaml',
  'toml',
  'html',
  'css',
  'c',
  'cpp',
  'rust',
  'go',
  'java',
  'sql',
  'diff',
  'dockerfile',
  'lua',
  'md',
  'mdx',
  'nix',
  'ini',
]

const highlighter = await createHighlighter({ themes: Object.values(shikiThemes), langs })
const loaded = new Set(highlighter.getLoadedLanguages())

export function highlight(code: string, lang = 'text') {
  return highlighter.codeToHtml(code.trimEnd(), {
    lang: loaded.has(lang) ? lang : 'text',
    themes: shikiThemes,
    defaultColor: false, // colours come from --shiki-light / --shiki-dark (see globals.css)
  })
}

/** Heading → id. Used for TOC entries and the matching heading ids in rendered MDX. */
export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')

type HastNode = {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}
const textOf = (n: HastNode): string =>
  n.type === 'text' ? (n.value ?? '') : (n.children ?? []).map(textOf).join('')

/** Give h2/h3 an id so the post TOC can link to them. */
function rehypeHeadingIds() {
  return (tree: HastNode) => {
    const walk = (n: HastNode) => {
      if ((n.tagName === 'h2' || n.tagName === 'h3') && !n.properties?.id)
        n.properties = { ...n.properties, id: slugify(textOf(n)) }
      n.children?.forEach(walk)
    }
    walk(tree)
  }
}

function parseFrontmatter(src: string) {
  const data = parseYaml(src) as Record<string, unknown> | null
  if (data && typeof data.preview === 'string')
    data.previewHtml = highlight(data.preview, typeof data.language === 'string' ? data.language : undefined)
  return data
}

/** MDX, skipping `?raw` imports (used for reading time); the plugin's own filter ignores queries. */
export function mdxPlugin(): Plugin {
  const plugin = mdx({
    remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
    rehypePlugins: [
      [
        rehypeShikiFromHighlighter,
        highlighter,
        { themes: shikiThemes, defaultColor: false, fallbackLanguage: 'text' },
      ],
      rehypeHeadingIds,
    ],
  }) as Plugin
  const transform = plugin.transform as Extract<Plugin['transform'], (...a: never[]) => unknown>
  return {
    ...plugin,
    enforce: 'pre',
    transform(code, id) {
      return id.includes('?raw') ? null : transform.call(this, code, id)
    },
  }
}

/* ---------- Content index ---------- */

export const collections = ['projects', 'writing', 'garden', 'workshops'] as const
export type IndexEntry = {
  file: string
  slug: string
  frontmatter: Record<string, unknown>
  words: number
  headings: { depth: 2 | 3; text: string; id: string }[]
}

const dataDir = fileURLToPath(new URL('../data', import.meta.url))

/** Frontmatter + word count + headings for every MDX file in a collection (no bodies). */
export function readCollection(coll: (typeof collections)[number]): IndexEntry[] {
  const dir = join(dataDir, coll)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .sort()
    .map((f) => {
      const src = readFileSync(join(dir, f), 'utf8')
      const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(src)
      const body = fm ? src.slice(fm[0].length) : src
      const prose = body.replace(/```[\s\S]*?```/g, '')
      const headings = [...prose.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((m) => {
        const text = m[2]!.trim()
        return { depth: m[1]!.length as 2 | 3, text, id: slugify(text) }
      })
      return {
        file: `data/${coll}/${f}`,
        slug: f.replace(/\.mdx$/, ''),
        frontmatter: (fm ? parseFrontmatter(fm[1]!) : null) ?? {},
        words: prose.split(/\s+/).filter(Boolean).length,
        headings,
      }
    })
}

/** `virtual:content-index`: every collection's metadata as JSON, so pages never bundle MDX bodies eagerly. */
export function contentIndex(): Plugin {
  const id = 'virtual:content-index'
  const resolved = '\0' + id
  return {
    name: 'content-index',
    resolveId: (source) => (source === id ? resolved : undefined),
    load(i) {
      if (i !== resolved) return
      const out = Object.fromEntries(collections.map((c) => [c, readCollection(c)]))
      for (const c of collections) for (const e of out[c]!) this.addWatchFile(resolve(dataDir, '..', e.file))
      return `export default ${JSON.stringify(out)}`
    },
    configureServer(server) {
      // New/deleted MDX files change the index itself.
      const refresh = (file: string) => {
        if (!file.startsWith(dataDir) || !file.endsWith('.mdx')) return
        const mod = server.moduleGraph.getModuleById(resolved)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh)
      server.watcher.on('unlink', refresh)
      server.watcher.on('change', refresh)
    },
  }
}
