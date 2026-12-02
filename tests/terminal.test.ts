import { describe, expect, it } from 'vitest'
import { buildFs, complete, run, undocumented, type Ctx } from '@/terminal/commands'
import { resolvePath } from '@/terminal/fs'

function harness() {
  const out: string[] = []
  const ctx: Ctx = {
    print: (l) => out.push(...(Array.isArray(l) ? l : [l])),
    frame: (l) => out.push(...(Array.isArray(l) ? l : [l])),
    clear: () => (out.length = 0),
    navigate: (to) => out.push(`NAV ${to}`),
    close: () => out.push('CLOSE'),
    copy: async () => true,
    sleep: async () => {},
    trap: () => {},
    cwd: [],
    setCwd: (c) => (ctx.cwd = c),
    history: [],
    fs: buildFs(),
    mode: 'drawer',
  }
  return { out, ctx }
}

describe('terminal', () => {
  it('documents every handler in data/terminal.ts', () => expect(undocumented).toEqual([]))

  it('resolves paths', () => {
    expect(resolvePath(['projects'], '..')).toEqual([])
    expect(resolvePath(['projects'], '~/writing')).toEqual(['writing'])
    expect(resolvePath([], '/home/liam/garden')).toEqual(['garden'])
  })

  it('runs ls, cd, cat and suggests on typos', async () => {
    const { out, ctx } = harness()
    await run(ctx, 'ls')
    expect(out.join('\n')).toMatch(/about\.md/)
    expect(out.join('\n')).not.toMatch(/\.secrets/)
    await run(ctx, 'cd projects')
    expect(ctx.cwd).toEqual(['projects'])
    await run(ctx, 'cat nope.md')
    expect(out.at(-1)).toMatch(/No such file/)
    await run(ctx, 'neofecth')
    expect(out.slice(-2)).toEqual(['bash: neofecth: command not found', "did you mean 'neofetch'?"])
  })

  it('serves static data commands and aliases', async () => {
    const { out, ctx } = harness()
    await run(ctx, '42')
    expect(out[0]).toMatch(/answer/)
    await run(ctx, 'q')
    expect(out.at(-1)).toBe('CLOSE')
  })

  it('prints uptime and opens a random entry', async () => {
    const { out, ctx } = harness()
    await run(ctx, 'uptime')
    expect(out[0]).toMatch(/^up \d+d \d\d:\d\d:\d\d/)
    await run(ctx, 'random')
    expect(out.at(-1)).toMatch(/^NAV \/(writing|projects|garden)\//)
  })

  it('tab-completes commands and paths', () => {
    const fs = buildFs()
    expect(complete(fs, [], 'neof').value).toBe('neofetch ')
    expect(complete(fs, [], 'cat abo').value).toBe('cat about.md')
    expect(complete(fs, [], 'cd proj').value).toBe('cd projects/')
  })
})
