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

function parseFrontmatter(src: string) {
  const data = parseYaml(src) as Record<string, unknown> | null
  if (data && typeof data.preview === 'string')
    data.previewHtml = highlight(data.preview, typeof data.language === 'string' ? data.language : undefined)
  return data
}

/** MDX, skipping `?raw` imports (used for reading time); the plugin's own filter ignores queries. */
export function mdxPlugin(): Plugin {
  const plugin = mdx({
    remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { parsers: { yaml: parseFrontmatter } }]],
    rehypePlugins: [
      [
        rehypeShikiFromHighlighter,
        highlighter,
        { themes: shikiThemes, defaultColor: false, fallbackLanguage: 'text' },
      ],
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
