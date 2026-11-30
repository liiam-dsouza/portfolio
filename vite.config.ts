/// <reference types="vitest/config" />
import { execSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { contentIndex, mdxPlugin } from './scripts/mdx.ts'
import { postbuild } from './scripts/postbuild.ts'

/** Last commits for /colophon (empty outside a git checkout). */
function changelog() {
  try {
    return execSync('git log -20 --date=short --pretty=format:%h%x09%ad%x09%s', { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean)
      .map((l) => {
        const [hash, date, subject] = l.split('\t')
        return { hash, date, subject }
      })
  } catch {
    return []
  }
}

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

/**
 * Make `vite preview` behave like the static hosts: serve 404.html for unknown paths, and apply the
 * generated `_headers` (CSP etc.) so e2e tests catch CSP violations. HSTS/upgrade are skipped on http.
 */
const preview404: Plugin = {
  name: 'preview-404',
  configurePreviewServer(server) {
    const headersFile = r('./dist/_headers')
    const headers = existsSync(headersFile)
      ? [...(readFileSync(headersFile, 'utf8').split(/\n\n/)[0] ?? '').matchAll(/^\s+([\w-]+): (.+)$/gm)]
          .filter(([, k]) => k !== 'Strict-Transport-Security')
          .map(([, k, v]) => [k!, v!.replace('; upgrade-insecure-requests', '')] as const)
      : []
    server.middlewares.use((req, res, next) => {
      for (const [k, v] of headers) res.setHeader(k, v)
      const path = (req.url ?? '/').split('?')[0]!.replace(/\/$/, '')
      if (!path || path.includes('.') || existsSync(r(`./dist${path}.html`))) return next()
      res.statusCode = 404
      res.setHeader('Content-Type', 'text/html')
      res.end(readFileSync(r('./dist/404.html')))
    })
  },
}

export default defineConfig({
  plugins: [mdxPlugin(), contentIndex(), react({ include: /\.(mdx|tsx?)$/ }), tailwindcss(), preview404],
  // Footer © year, fixed at build time so SSR and hydration agree.
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
    __CHANGELOG__: JSON.stringify(changelog()),
  },
  resolve: {
    alias: [
      { find: /^@data$/, replacement: r('./data/index.ts') },
      { find: /^@data\//, replacement: r('./data/') + '/' },
      { find: /^@\//, replacement: r('./src/') + '/' },
    ],
  },
  // SOURCEMAP=1 for bundle analysis
  build: {
    sourcemap: process.env.SOURCEMAP === '1',
    // Keep fonts as files: inlined base64 subsets bloat the render-blocking stylesheet.
    assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
  },
  ssgOptions: {
    dirStyle: 'flat',
    beastiesOptions: false,
    formatting: 'none',
    // Helmet injects tags at the top of <head>; charset must come first.
    onPageRendered: (_route, html) =>
      html.replace(/\s*<meta charset="UTF-8">/, '').replace('<head>', '<head><meta charset="UTF-8">'),
    onFinished: postbuild,
  },
  test: { include: ['tests/**/*.test.ts'] },
})
