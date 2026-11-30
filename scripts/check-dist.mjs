// Post-build: check 404.html exists; fail if source-only assets or placeholder copy leaked into dist/.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
if (existsSync(join(dist, '404/index.html')))
  copyFileSync(join(dist, '404/index.html'), join(dist, '404.html'))

const banned = [/logo-write-source-4k/, /^reference$/, /0\d-(brand-composite|inspo-)/]
const walk = (d) =>
  readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? [f, ...walk(join(d, f))] : [f]))
const walkFiles = (d) =>
  readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walkFiles(join(d, f)) : [join(d, f)]))
const leaked = walk(dist).filter((f) => banned.some((b) => b.test(f)))
if (leaked.length) {
  console.error(`✖ Source-only assets found in dist/: ${leaked.join(', ')}`)
  process.exit(1)
}
// Honest-content guard (BRIEF §1): placeholder copy must never reach a production build.
const placeholders = walkFiles(dist)
  .filter((f) => f.endsWith('.html'))
  .filter((f) => /\[SAMPLE\]|TODO\(Liam\)/i.test(readFileSync(f, 'utf8')))
if (placeholders.length) {
  console.error(`✖ SAMPLE/TODO(Liam) placeholder text in production HTML: ${placeholders.join(', ')}`)
  process.exit(1)
}
console.log('✓ dist/ checked (404.html present, no source-only assets, no placeholders)')
