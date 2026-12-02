/**
 * MDX pipeline: frontmatter export + Shiki (Catppuccin Latte/Mocha, dual-theme CSS vars).
 * The same highlighter turns a garden entry's `preview` frontmatter into `previewHtml` at
 * compile time, so no highlighter ships to the browser.
 */
import mdx from '@mdx-js/rollup'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import remarkGfm from 'remark-gfm'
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
  'jsonc',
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

/* WCAG AA on a transparent block (§3.2): Latte is tuned for its #eff1f5 base, and some hues drop below
   4.5:1 on our white page. Darken just those (same hue) until they pass. Mocha already passes on #0A0A0A. */
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
export const contrastOnWhite = (hex: string) => 1.05 / (luminance(hex) + 0.05)
function darkenToAA(hex: string) {
  let [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  let out = hex
  while (contrastOnWhite(out) < 4.5) {
    ;[r, g, b] = [r!, g!, b!].map((c) => Math.max(0, Math.floor(c * 0.96)))
    out = '#' + [r, g, b].map((c) => c!.toString(16).padStart(2, '0')).join('')
  }
  return out
}
const latte = highlighter.getTheme(shikiThemes.light)
const latteColors = new Set(
  [latte.fg, ...latte.settings.map((s) => s.settings.foreground)].filter((c): c is string =>
    /^#[0-9a-f]{6}$/i.test(c ?? ''),
  ),
)
export const colorReplacements = {
  [shikiThemes.light]: Object.fromEntries(
    [...latteColors].filter((c) => contrastOnWhite(c) < 4.5).map((c) => [c.toLowerCase(), darkenToAA(c)]),
  ),
}

export function highlight(code: string, lang = 'text') {
  return highlighter.codeToHtml(code.trimEnd(), {
    lang: loaded.has(lang) ? lang : 'text',
    themes: shikiThemes,
    colorReplacements,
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
/** Repeated headings (e.g. "Practice" in every section) get -2, -3… so every id is unique and every link works. */
export function uniqueSlugger() {
  const seen = new Map<string, number>()
  return (text: string) => {
    const base = slugify(text)
    const n = (seen.get(base) ?? 0) + 1
    seen.set(base, n)
    return n === 1 ? base : `${base}-${n}`
  }
}

const textOf = (n: HastNode): string =>
  n.type === 'text' ? (n.value ?? '') : (n.children ?? []).map(textOf).join('')

/** Give h2/h3 an id so the post TOC can link to them. */
function rehypeHeadingIds() {
  return (tree: HastNode) => {
    const slug = uniqueSlugger()
    const walk = (n: HastNode) => {
      if ((n.tagName === 'h2' || n.tagName === 'h3') && !n.properties?.id)
        n.properties = { ...n.properties, id: slug(textOf(n)) }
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
    // remark-gfm: tables, strikethrough, autolinks and task lists in MDX
    remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm],
    rehypePlugins: [
      [
        rehypeShikiFromHighlighter,
        highlighter,
        { themes: shikiThemes, colorReplacements, defaultColor: false, fallbackLanguage: 'text' },
      ],
      rehypeHeadingIds,
    ],
  }) as Plugin
  const transform = plugin.transform as Extract<Plugin['transform'], (...a: never[]) => unknown>
  const pluginConfig = plugin.config as Extract<Plugin['config'], (...a: never[]) => unknown>
  let stripDrafts = false
  return {
    ...plugin,
    enforce: 'pre',
    config(config, env) {
      // Production builds must not ship draft text, even in unreachable JS chunks.
      stripDrafts =
        env.command === 'build' && env.mode !== 'development' && process.env.VITE_SHOW_DRAFTS !== '1'
      return pluginConfig.call(this, config, env)
    },
    transform(code, id) {
      if (id.includes('?raw')) return null
      if (stripDrafts && id.endsWith('.mdx')) {
        const fm = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(code)
        if (fm && /^draft:\s*true\s*$/m.test(fm[1]!)) code = '---\ndraft: true\n---\n' // ship nothing of a draft
      }
      return transform.call(this, code, id)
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
      // Code fences and {/* MDX comments */} never render, so they add no headings or words.
      const prose = body.replace(/```[\s\S]*?```/g, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
      const slug = uniqueSlugger()
      const headings = [...prose.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((m) => {
        const text = m[2]!.trim()
        return { depth: m[1]!.length as 2 | 3, text: text.replace(/[*_`]/g, ''), id: slug(text) }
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
  let stripDrafts = false
  return {
    name: 'content-index',
    config(_config, env) {
      stripDrafts =
        env.command === 'build' && env.mode !== 'development' && process.env.VITE_SHOW_DRAFTS !== '1'
    },
    resolveId: (source) => (source === id ? resolved : undefined),
    load(i) {
      if (i !== resolved) return
      // Production builds leave drafts out entirely (no titles or headings in the shipped JS).
      const keep = (e: IndexEntry) => !(stripDrafts && e.frontmatter.draft === true)
      const out = Object.fromEntries(collections.map((c) => [c, readCollection(c).filter(keep)]))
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
