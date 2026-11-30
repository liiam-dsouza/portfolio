/// <reference types="vitest/config" />
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mdxPlugin } from './scripts/mdx'

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

/** `vite preview` falls back to index.html for unknown paths; static hosts serve 404.html. Match the hosts. */
const preview404: Plugin = {
  name: 'preview-404',
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = (req.url ?? '/').split('?')[0]!.replace(/\/$/, '')
      if (!path || path.includes('.') || existsSync(r(`./dist${path}.html`))) return next()
      res.statusCode = 404
      res.setHeader('Content-Type', 'text/html')
      res.end(readFileSync(r('./dist/404.html')))
    })
  },
}

export default defineConfig({
  plugins: [mdxPlugin(), react({ include: /\.(mdx|tsx?)$/ }), tailwindcss(), preview404],
  // Footer © year, fixed at build time so SSR and hydration agree.
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  resolve: {
    alias: [
      { find: /^@data$/, replacement: r('./data/index.ts') },
      { find: /^@data\//, replacement: r('./data/') + '/' },
      { find: /^@\//, replacement: r('./src/') + '/' },
    ],
  },
  ssgOptions: {
    dirStyle: 'flat',
    formatting: 'none',
    // Helmet injects tags at the top of <head>; charset must come first.
    onPageRendered: (_route, html) =>
      html.replace(/\s*<meta charset="UTF-8">/, '').replace('<head>', '<head><meta charset="UTF-8">'),
  },
  test: { include: ['tests/**/*.test.ts'] },
})
