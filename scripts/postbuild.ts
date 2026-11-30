/**
 * Runs after prerendering (ssgOptions.onFinished): feeds, sitemap, humans/security.txt and one
 * OG image per page (satori → resvg). Reads the same /data the site does.
 */
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import siteRaw from '../data/site.ts'
import eggsRaw from '../data/eggs.ts'
import { eggsSchema, siteSchema } from '../data/schema.ts'
import { readCollection, type IndexEntry } from './mdx.ts'

const site = siteSchema.parse(siteRaw)
const eggs = eggsSchema.parse(eggsRaw)
const root = fileURLToPath(new URL('..', import.meta.url))
const showDrafts = process.env.VITE_SHOW_DRAFTS === '1'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const decode = (s: string) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]))

const published = (coll: 'writing' | 'garden') =>
  readCollection(coll)
    .filter((e) => showDrafts || !e.frontmatter.draft)
    .sort((a, b) => String(b.frontmatter.date).localeCompare(String(a.frontmatter.date)))

function rss(
  file: string,
  title: string,
  path: string,
  entries: IndexEntry[],
  describe: (e: IndexEntry) => string,
) {
  const items = entries
    .map((e) => {
      const fm = e.frontmatter
      const link = `${site.url}${path}/${e.slug}`
      const tags = Array.isArray(fm.tags)
        ? fm.tags.map((t) => `<category>${esc(String(t))}</category>`).join('')
        : ''
      return `<item><title>${esc(String(fm.title))}</title><link>${link}</link><guid>${link}</guid><pubDate>${new Date(String(fm.date)).toUTCString()}</pubDate><description>${esc(describe(e))}</description>${tags}</item>`
    })
    .join('\n')
  return [
    file,
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${esc(title)}</title><link>${site.url}${path}</link><description>${esc(site.tagline)}</description><language>en-AU</language>
<atom:link href="${site.url}/${file}" rel="self" type="application/rss+xml"/>
${items}
</channel></rss>
`,
  ] as const
}

/* ---------- OG images ---------- */
const font = (w: number) =>
  readFileSync(
    join(root, `node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${w}-normal.woff`),
  )
const fonts = [
  { name: 'JetBrains Mono', data: font(400), weight: 400 as const, style: 'normal' as const },
  { name: 'JetBrains Mono', data: font(700), weight: 700 as const, style: 'normal' as const },
]
const logo = `data:image/svg+xml;base64,${Buffer.from(
  readFileSync(join(root, 'assets/logo.svg'), 'utf8').replace(/currentColor/g, '#0000FF'),
).toString('base64')}`

// Minimal hyperscript for satori (no JSX in this node script).
type El = { type: string; props: Record<string, unknown> }
const h = (type: string, style: Record<string, unknown>, ...children: (El | string)[]): El => ({
  type,
  props: { style, children },
})

async function ogImage(title: string, section: string) {
  const svg = await satori(
    h(
      'div',
      { width: '100%', height: '100%', display: 'flex', background: '#FFFFFF', fontFamily: 'JetBrains Mono' },
      h('div', { width: 28, height: '100%', background: '#0000FF' }),
      h(
        'div',
        {
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          border: '4px solid #0A0A0A',
          borderLeft: 'none',
        },
        { type: 'img', props: { src: logo, width: 360, height: 77 } },
        h(
          'div',
          { display: 'flex', flexDirection: 'column', gap: 20 },
          h('div', { fontSize: 24, color: '#5B6070', fontWeight: 700, letterSpacing: 2 }, section),
          h(
            'div',
            {
              fontSize: title.length > 60 ? 52 : 64,
              fontWeight: 700,
              color: '#0A0A0A',
              lineHeight: 1.1,
              letterSpacing: -1,
            },
            title,
          ),
        ),
        h(
          'div',
          { display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#5B6070' },
          h('span', {}, `liam@portfolio:~$`),
          h('span', { color: '#0000FF', fontWeight: 700 }, site.domain),
        ),
      ),
    ) as unknown as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts },
  )
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng()
}

export async function postbuild(dist: string) {
  const out: (readonly [string, string])[] = []
  const pages = walk(dist)
    .filter((f) => f.endsWith('.html') && !f.endsWith('404.html'))
    .map((f) => {
      const html = readFileSync(f, 'utf8')
      const route =
        '/' +
        relative(dist, f)
          .replace(/\.html$/, '')
          .replace(/^index$/, '')
      return { route, html, noindex: /<meta[^>]*name="robots"[^>]*noindex/.test(html) }
    })

  // Feeds
  out.push(
    rss('rss.xml', `${site.name} // writing`, '/writing', published('writing'), (e) =>
      String(e.frontmatter.summary),
    ),
  )
  out.push(
    rss('garden.xml', `${site.name} // digital garden`, '/garden', published('garden'), (e) =>
      String(e.frontmatter.preview ?? e.frontmatter.title),
    ),
  )

  // Sitemap (indexable pages only)
  const today = new Date().toISOString().slice(0, 10)
  out.push([
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => !p.noindex)
  .map((p) => `<url><loc>${site.url}${p.route}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`,
  ])

  // robots.txt (with the first CTF clue)
  out.push([
    'robots.txt',
    [
      ...eggs.ctf.robots,
      'User-agent: *',
      'Allow: /',
      'Disallow: /flag',
      '',
      `Sitemap: ${site.url}/sitemap.xml`,
      '',
    ].join('\n'),
  ])

  // humans.txt / security.txt
  out.push([
    'humans.txt',
    `/* TEAM */
  Developer, designer, writer: ${site.name}
  Contact: ${site.email}
  From: Brisbane, Australia
  ${site.socials.map((s) => `${s.id}: ${s.url}`).join('\n  ')}

/* SITE */
  Built: ${today}
  Standards: HTML5, CSS, TypeScript
  Components: React, Vite, Tailwind CSS, shadcn/ui, MDX, Shiki
  Fonts: JetBrains Mono, Inter
  Trackers: none

/* NOTE */
  ${site.tagline}.

${eggs.ctf.humans.join('\n')}
`,
  ])
  const expires = new Date(Date.now() + 365 * 864e5).toISOString()
  out.push([
    '.well-known/security.txt',
    [
      `Contact: mailto:${site.email}`,
      `Expires: ${expires}`,
      site.pgp.fingerprint ? `Encryption: ${site.url}${site.pgp.publicKeyPath}` : '',
      'Preferred-Languages: en',
      `Canonical: ${site.url}/.well-known/security.txt`,
      '',
      ...eggs.ctf.security,
    ]
      .filter(Boolean)
      .join('\n') + '\n',
  ])

  // Security headers (§11) for Cloudflare Pages / Netlify. Every inline <script> on every page is
  // hashed into script-src, so no 'unsafe-inline' for scripts. JSON-LD isn't executed, so it's exempt.
  const hashes = new Set<string>()
  for (const f of walk(dist).filter((f) => f.endsWith('.html')))
    for (const m of readFileSync(f, 'utf8').matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g))
      if (!/application\/ld\+json/.test(m[1]!))
        hashes.add(`'sha256-${createHash('sha256').update(m[2]!).digest('base64')}'`)
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].sort().join(' ')}`,
    // React/motion set inline style attributes; stylesheets themselves are self-hosted.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:", // Vite inlines small font subsets
    "media-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ')
  out.push([
    '_headers',
    `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Strict-Transport-Security: max-age=63072000; includeSubDomains
  Cross-Origin-Opener-Policy: same-origin

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/boot/*
  Cache-Control: public, max-age=604800
`,
  ])

  for (const [file, body] of out) {
    mkdirSync(dirname(join(dist, file)), { recursive: true })
    writeFileSync(join(dist, file), body)
  }

  // OG images: same path scheme as ogImagePath() in src/components/Seo.tsx
  for (const p of pages) {
    const raw = decode(/<title[^>]*>([^<]*)<\/title>/.exec(p.html)?.[1] ?? site.name)
    const suffix = site.seo.titleTemplate.replace('%s', '')
    const title = p.route === '/' ? site.tagline : raw.replace(suffix, '')
    const section =
      p.route === '/' ? site.name.toUpperCase() : `~${p.route.split('/').slice(0, 2).join('/')}`.toUpperCase()
    const file = join(dist, 'og', `${p.route === '/' ? 'index' : p.route.slice(1)}.png`)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, await ogImage(title, section))
  }
  console.log(`✓ postbuild: ${out.length} files, ${pages.length} OG images`)
}
