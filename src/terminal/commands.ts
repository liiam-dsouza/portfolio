/**
 * Command registry. To add a command: add its help text to data/terminal.ts and, if it needs
 * logic (not just static `output`), a handler here. Copy lives in terminal.messages.
 */
import { about, eggs, posts, projects, site, talks, terminal, workshops, garden, now } from '@data'
import { found, unlock } from '@/lib/achievements'
import { setTheme, toggleTheme, setEffects } from '@/lib/prefs'
import { distance } from '@/lib/fuzzy'
import { search } from '@/lib/search'
import { uptime, yearRange } from '@/lib/dates'
import { knownPaths } from '@/routes-list'
import { buildFs, displayPath, lookup, resolvePath, type FsDir } from './fs'

export type LineKind = 'out' | 'err' | 'accent' | 'muted'

export type Ctx = {
  print: (lines: string | string[], kind?: LineKind) => void
  /** Replace the last printed block (for animations). */
  frame: (lines: string | string[]) => void
  clear: () => void
  navigate: (to: string) => void
  close: () => void
  copy: (text: string) => Promise<boolean>
  /** Resolves after `ms`, instantly when effects are off. Throws if the user hits Ctrl+C. */
  sleep: (ms: number) => Promise<void>
  /** Route the next input line(s) to `handler` until it returns true (vim). */
  trap: (handler: (line: string) => boolean) => void
  cwd: string[]
  setCwd: (cwd: string[]) => void
  history: string[]
  fs: FsDir
  mode: 'page' | 'drawer'
}

type Handler = (ctx: Ctx, args: string[]) => void | Promise<void>

const m = terminal.messages
/** Fill `{x}` placeholders in a message. */
export function msg(key: string, vars: Record<string, string> = {}): string[] {
  const raw = m[key] ?? key
  return (Array.isArray(raw) ? raw : [raw]).map((l) =>
    l.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? ''),
  )
}

const list = (items: { title: string; meta?: string; path?: string }[]) =>
  items.length
    ? items.map(
        (it, i) => `${String(i + 1).padStart(2, '0')}  ${it.title}${it.meta ? `  // ${it.meta}` : ''}`,
      )
    : msg('empty')

function catFile(ctx: Ctx, cmd: string, arg: string | undefined, n?: number) {
  if (!arg) return ctx.print(msg('usage', { usage: terminal.commands[cmd]?.usage ?? cmd }), 'err')
  const node = lookup(ctx.fs, resolvePath(ctx.cwd, arg))
  if (!node) return ctx.print(msg('noSuchFile', { cmd, path: arg }), 'err')
  if (node.kind === 'dir') return ctx.print(msg('isDir', { cmd, path: arg }), 'err')
  if (node.content === terminal.secrets) unlock('secrets')
  ctx.print(n ? node.content.slice(0, n) : node.content)
}

function ls(ctx: Ctx, args: string[]) {
  const all = args.some((a) => /^-\w*a/.test(a))
  const long = args.some((a) => /^-\w*l/.test(a))
  const target = args.find((a) => !a.startsWith('-'))
  const node = lookup(ctx.fs, resolvePath(ctx.cwd, target))
  if (!node) return ctx.print(msg('noSuchFile', { cmd: 'ls', path: target ?? '' }), 'err')
  if (node.kind === 'file') return ctx.print(target ?? '')
  const names = Object.keys(node.children)
    .filter((n) => all || !n.startsWith('.'))
    .sort()
    .map((n) => (node.children[n]!.kind === 'dir' ? `${n}/` : n))
  if (!names.length) return ctx.print(msg('empty'), 'muted')
  ctx.print(
    long
      ? names.map((n) => `${n.endsWith('/') ? 'drwxr-xr-x' : '-rw-r--r--'}  liam  ${n}`)
      : names.join('   '),
  )
}

function tree(ctx: Ctx, args: string[]) {
  const start = lookup(ctx.fs, resolvePath(ctx.cwd, args[0]))
  if (!start || start.kind !== 'dir')
    return ctx.print(msg('noSuchFile', { cmd: 'tree', path: args[0] ?? '' }), 'err')
  const out = [args[0] ?? '.']
  const walk = (d: FsDir, prefix: string) => {
    const names = Object.keys(d.children)
      .filter((n) => !n.startsWith('.'))
      .sort()
    names.forEach((n, i) => {
      const last = i === names.length - 1
      const child = d.children[n]!
      out.push(`${prefix}${last ? '└── ' : '├── '}${n}${child.kind === 'dir' ? '/' : ''}`)
      if (child.kind === 'dir') walk(child, prefix + (last ? '    ' : '│   '))
    })
  }
  walk(start, '')
  ctx.print(out)
}

function cowsay(text: string) {
  const t = text || 'moo'
  return [
    ` ${'_'.repeat(t.length + 2)}`,
    `< ${t} >`,
    ` ${'-'.repeat(t.length + 2)}`,
    '        \\   ^__^',
    '         \\  (oo)\\_______',
    '            (__)\\       )\\/\\',
    '                ||----w |',
    '                ||     ||',
  ]
}

export const handlers: Record<string, Handler> = {
  help: (ctx) => {
    const visible = Object.entries(terminal.commands).filter(([, c]) => !c.hidden)
    const w = Math.max(...visible.map(([n]) => n.length)) + 2
    ctx.print(msg('helpHeader'), 'muted')
    ctx.print(visible.map(([n, c]) => `  ${n.padEnd(w)}${c.description}`))
  },
  man: (ctx, [cmd]) => {
    const c = cmd ? terminal.commands[cmd] : undefined
    if (!cmd) return ctx.print(msg('usage', { usage: 'man <command>' }), 'err')
    if (!c) return ctx.print(msg('noManual', { cmd }), 'err')
    ctx.print([`NAME`, `    ${cmd} - ${c.description}`, `SYNOPSIS`, `    ${c.usage ?? cmd}`])
  },
  whoami: (ctx) => ctx.print([`liam // ${site.tagline.toLowerCase()}`, ...about.bio.slice(0, 1)]),
  about: (ctx) => catFile(ctx, 'cat', '~/about.md'),
  projects: (ctx) => ctx.print(list(projects.map((p) => ({ title: p.title, meta: p.summary })))),
  writing: (ctx) => ctx.print(list(posts.map((p) => ({ title: p.title, meta: p.date })))),
  talks: (ctx) => ctx.print(list(talks.map((t) => ({ title: t.talkTitle, meta: `${t.event}, ${t.date}` })))),
  workshops: (ctx) => ctx.print(list(workshops.map((w) => ({ title: w.title, meta: w.summary })))),
  garden: (ctx) => ctx.print(list(garden.map((g) => ({ title: g.title, meta: g.kind })))),
  skills: (ctx) => catFile(ctx, 'cat', '~/skills.txt'),
  now: (ctx) => ctx.print([`updated ${now.lastUpdated}`, ...now.entries.map((e) => `${e.label}: ${e.text}`)]),
  uses: (ctx) => catFile(ctx, 'cat', '~/uses.md'),
  contact: (ctx) => catFile(ctx, 'cat', '~/contact.txt'),
  email: async (ctx) => {
    ctx.print(site.email)
    if (await ctx.copy(site.email)) ctx.print(msg('copied', { what: 'email' }), 'accent')
  },
  pgp: async (ctx) => {
    const fp = site.pgp.fingerprint
    if (!fp) return ctx.print(msg('noPgp'), 'muted')
    ctx.print(fp)
    if (await ctx.copy(fp.replace(/\s/g, ''))) ctx.print(msg('copied', { what: 'fingerprint' }), 'accent')
  },
  cv: (ctx) => {
    if (!site.cv) return ctx.print(msg('noCv'), 'muted')
    const a = document.createElement('a')
    a.href = site.cv
    a.download = ''
    a.click()
  },
  goto: (ctx, [route]) => {
    if (!route) return ctx.print(msg('usage', { usage: 'goto <route>' }), 'err')
    const to = route.startsWith('/') ? route : `/${route}`
    ctx.print(msg('navigating', { route: to }), 'muted')
    ctx.navigate(to)
  },
  open: (ctx, [arg]) => {
    if (!arg) return ctx.print(msg('usage', { usage: 'open <path>' }), 'err')
    const node = lookup(ctx.fs, resolvePath(ctx.cwd, arg))
    if (!node) return ctx.print(msg('noSuchFile', { cmd: 'open', path: arg }), 'err')
    const dirRoute = node.kind === 'dir' ? `/${resolvePath(ctx.cwd, arg)[0] ?? ''}` : undefined
    const route =
      node.kind === 'file' ? node.route : knownPaths.includes(dirRoute ?? '') ? dirRoute : undefined
    if (!route) return ctx.print(msg('noSuchFile', { cmd: 'open', path: arg }), 'err')
    ctx.print(msg('navigating', { route }), 'muted')
    ctx.navigate(route)
  },
  ls,
  cd: (ctx, [arg]) => {
    const path = resolvePath(ctx.cwd, arg ?? '~')
    const node = lookup(ctx.fs, path)
    if (!node) return ctx.print(msg('noSuchFile', { cmd: 'cd', path: arg ?? '' }), 'err')
    if (node.kind !== 'dir') return ctx.print(msg('notDir', { path: arg ?? '' }), 'err')
    ctx.setCwd(path)
  },
  pwd: (ctx) => ctx.print(`/home/liam${ctx.cwd.length ? '/' + ctx.cwd.join('/') : ''}`),
  cat: (ctx, args) => catFile(ctx, 'cat', args[0]),
  head: (ctx, args) => {
    const n = args[0] === '-n' ? Number(args[1]) : 5
    catFile(ctx, 'head', args[0] === '-n' ? args[2] : args[0], Number.isFinite(n) && n > 0 ? n : 5)
  },
  tree,
  search: (ctx, args) => {
    const q = args.join(' ')
    if (!q) return ctx.print(msg('usage', { usage: 'search <query>' }), 'err')
    const hits = search(q)
    ctx.print(
      hits.length ? hits.map((h) => `${h.kind.padEnd(9)}${h.title}  → goto ${h.route}`) : msg('empty'),
    )
  },
  theme: (ctx, [arg = 'toggle']) => {
    if (arg === 'light' || arg === 'dark') setTheme(arg)
    else if (arg === 'toggle') toggleTheme()
    else return ctx.print(msg('usage', { usage: 'theme [light|dark|toggle]' }), 'err')
    ctx.print(
      msg('themeSet', { theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light' }),
      'accent',
    )
  },
  effects: (ctx, [arg]) => {
    const on = arg ? arg === 'on' : document.documentElement.dataset.effects === 'off'
    setEffects(on)
    ctx.print(msg('effectsSet', { state: on ? 'on' : 'off' }), 'accent')
  },
  history: (ctx) => ctx.print(ctx.history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`)),
  clear: (ctx) => ctx.clear(),
  echo: (ctx, args) => ctx.print(args.join(' ')),
  date: (ctx) => ctx.print(new Date().toString()),
  uname: (ctx, [flag]) =>
    ctx.print(
      flag === '-a'
        ? `liamsh ${site.domain} 2.0.0 ${new Date().getFullYear()} browser/${navigator.platform || 'web'}`
        : 'liamsh',
    ),
  neofetch: (ctx) => {
    const art = eggs.console.banner
    const width = Math.max(...art.map((l) => l.length)) + 3
    const facts = [
      `liam@${site.domain}`,
      '-'.repeat(site.domain.length + 5),
      ...terminal.neofetch.map((f) => `${f.label}: ${f.value}`),
    ]
    // Phones: logo above the facts, as fastfetch does in a narrow terminal; side by side would wrap.
    if (typeof matchMedia !== 'undefined' && matchMedia('(max-width: 639px)').matches)
      return ctx.print([...art, '', ...facts].join('\n'))
    const rows = Math.max(art.length, facts.length)
    // One block, so the terminal sets the whole thing with the art's tight leading
    ctx.print(
      Array.from({ length: rows }, (_, i) => `${(art[i] ?? '').padEnd(width)}${facts[i] ?? ''}`).join('\n'),
    )
  },
  git: (ctx, [sub]) => {
    if (sub !== 'log') return ctx.print(msg('gitUsage'), 'err')
    if (!about.timeline.length) return ctx.print(msg('noTimeline'), 'muted')
    ctx.print(
      about.timeline.flatMap((t, i) => [
        `commit ${(t.start.replace(/-/g, '') + i).padEnd(10, '0')}`,
        `Date:   ${yearRange(t.start, t.end, ' → ', 'now')}`,
        '',
        `    ${t.title} @ ${t.org}`,
        '',
      ]),
    )
  },
  uptime: (ctx) => ctx.print(`up ${uptime(site.uptimeSince)} (since ${site.uptimeSince})`),
  random: (ctx) => {
    const all = [
      ...posts.map((p) => `/writing/${p.slug}`),
      ...projects.map((p) => `/projects/${p.slug}`),
      ...garden.map((g) => `/garden/${g.slug}`),
    ]
    const to = all[Math.floor(Math.random() * all.length)]
    if (!to) return ctx.print(msg('empty'), 'muted')
    ctx.print(msg('navigating', { route: to }), 'muted')
    ctx.navigate(to)
  },
  exit: (ctx) => (ctx.mode === 'drawer' ? ctx.close() : ctx.print(msg('exitPage'), 'muted')),
  fortune: (ctx) => ctx.print(terminal.fortunes[Math.floor(Math.random() * terminal.fortunes.length)]!),
  cowsay: (ctx, args) => {
    unlock('cowsay')
    ctx.print(cowsay(args.join(' ')))
  },
  achievements: (ctx) => {
    const have = found()
    ctx.print(`you've found ${have.length}/${eggs.achievements.length} secrets`, 'accent')
    ctx.print(
      eggs.achievements.map((a) =>
        have.includes(a.id) ? `  [✓] ${a.label}` : `  [ ] ??? (hint: ${a.hint})`,
      ),
    )
    ctx.print('full list: cd /achievements', 'muted')
  },
  base64: (ctx, args) => {
    const decode = args[0] === '-d'
    const text = (decode ? args.slice(1) : args).join(' ')
    if (!text) return ctx.print(msg('usage', { usage: 'base64 [-d] <text>' }), 'err')
    try {
      // UTF-8 safe both ways
      ctx.print(
        decode
          ? new TextDecoder().decode(Uint8Array.from(atob(text), (c) => c.charCodeAt(0)))
          : btoa(String.fromCharCode(...new TextEncoder().encode(text))),
      )
    } catch {
      ctx.print('base64: invalid input', 'err')
    }
  },

  /* ---------- fun ---------- */
  sudo: (ctx, args) => {
    unlock('sudo')
    ctx.print(args.join(' ') === 'make me a sandwich' ? msg('sandwich') : msg('sudo'), 'err')
  },
  rm: async (ctx, args) => {
    if (!args.includes('-rf') || !args.includes('/'))
      return ctx.print(msg('usage', { usage: 'rm -rf / (go on)' }), 'err')
    for (const line of msg('rmrf')) {
      ctx.print(line, 'err')
      await ctx.sleep(350)
    }
    await ctx.sleep(500)
    ctx.print(msg('rmrfRestore'), 'accent')
    unlock('rmrf')
  },
  vim: (ctx) => {
    ctx.print(msg('vim'), 'muted')
    ctx.trap((line) => {
      if (/^:(q|wq|q!|x)$/.test(line.trim())) {
        ctx.print(msg('vimQuit'), 'accent')
        unlock('vim')
        return true
      }
      ctx.print('E492: Not an editor command: ' + line, 'err')
      return false
    })
  },
  nano: (ctx) => ctx.print(msg('nano'), 'muted'),
  emacs: (ctx) => ctx.print(msg('emacs'), 'muted'),
  hack: async (ctx) => {
    unlock('hack')
    for (const line of msg('hack')) {
      ctx.print(line, 'accent')
      await ctx.sleep(400)
    }
  },
  nmap: async (ctx) => {
    for (const line of msg('nmap')) {
      ctx.print(line)
      await ctx.sleep(150)
    }
  },
  ping: async (ctx, [host = site.domain]) => {
    for (const line of msg('ping', { host })) {
      ctx.print(line)
      await ctx.sleep(300)
    }
  },
  ssh: (ctx) => ctx.print(msg('ssh'), 'muted'),
  launch: async (ctx) => {
    for (const line of msg('launch')) {
      ctx.print(line, 'accent')
      await ctx.sleep(line.startsWith('T-minus') ? 700 : 80)
    }
  },
  matrix: async (ctx) => {
    const chars = 'ｱｲｳｴｵｶｷｸｹｺ01<>/{}#$'
    const row = () =>
      Array.from({ length: 48 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    ctx.print('')
    // ~4 updates/s: well under the 3 flashes/s photosensitivity limit for full-screen changes (only text moves)
    for (let i = 0; i < 10; i++) {
      ctx.frame(Array.from({ length: 6 }, row))
      await ctx.sleep(250)
    }
    ctx.print(msg('matrixEnd'), 'accent')
  },
  sl: async (ctx) => {
    const train = ['   ====        ________', '  _D _|  |_____|  [] |', ' (o)(o)-(o)--(o)(o)-(o)']
    ctx.print('')
    for (let x = 30; x >= 0; x -= 3) {
      ctx.frame(train.map((l) => ' '.repeat(x) + l))
      await ctx.sleep(90)
    }
    ctx.print(msg('sl'), 'muted')
  },
}

/** Resolve aliases, then: static data output → handler → "command not found" + suggestion. */
export async function run(ctx: Ctx, line: string) {
  let input = line.trim()
  if (!input) return
  const first = input.split(/\s+/)[0]!
  if (terminal.aliases[first]) input = input.replace(first, terminal.aliases[first]!)
  const [cmd, ...args] = input.split(/\s+/) as [string, ...string[]]
  const doc = terminal.commands[cmd]
  if (doc?.output) return ctx.print(doc.output)
  const handler = handlers[cmd]
  if (handler) return handler(ctx, args)
  ctx.print(msg('notFound', { cmd }), 'err')
  const names = Object.keys(terminal.commands)
  const best = names.map((n) => ({ n, d: distance(cmd, n) })).sort((a, b) => a.d - b.d)[0]
  if (best && best.d <= 2) ctx.print(msg('didYouMean', { suggestion: best.n }), 'muted')
}

/** Tab completion: command names for the first word, paths after that. */
export function complete(fs: FsDir, cwd: string[], value: string): { value: string; options: string[] } {
  const parts = value.split(/\s+/)
  if (parts.length === 1) {
    const opts = Object.keys(terminal.commands).filter(
      (c) => c.startsWith(parts[0]!) && !terminal.commands[c]!.hidden,
    )
    return { value: opts.length === 1 ? `${opts[0]} ` : value, options: opts.length > 1 ? opts : [] }
  }
  const partial = parts.at(-1)!
  const slash = partial.lastIndexOf('/')
  const base = slash >= 0 ? partial.slice(0, slash + 1) : ''
  const stem = partial.slice(slash + 1)
  const node = lookup(fs, resolvePath(cwd, base || '.'))
  if (!node || node.kind !== 'dir') return { value, options: [] }
  const opts = Object.keys(node.children)
    .filter((n) => n.startsWith(stem) && (stem.startsWith('.') || !n.startsWith('.')))
    .map((n) => (node.children[n]!.kind === 'dir' ? `${n}/` : n))
  if (opts.length === 1) return { value: [...parts.slice(0, -1), base + opts[0]].join(' '), options: [] }
  return { value, options: opts }
}

export { buildFs, displayPath }
// The terminal hard-codes no handler list: every key in `handlers` must be documented in data.
export const undocumented = Object.keys(handlers).filter((h) => !terminal.commands[h])
