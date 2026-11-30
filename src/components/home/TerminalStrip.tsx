import { useEffect, useState } from 'react'
import { terminal } from '@data'
import { useEffects } from '@/lib/prefs'
import { setOpen } from '@/lib/ui'

const lines = terminal.whoami
const [user, dir] = terminal.prompt.split(':')

/** Cycles whoami lines with a typewriter. Static first line when effects are off (and in prerendered HTML). */
function useTypewriter(enabled: boolean) {
  const [state, setState] = useState({ line: 0, chars: lines[0]!.length, deleting: false })

  useEffect(() => {
    if (!enabled) return
    const text = lines[state.line]!
    const done = !state.deleting && state.chars === text.length
    const delay = done ? 2400 : state.deleting ? 18 : 38
    const t = setTimeout(() => {
      setState((s) => {
        if (done) return { ...s, deleting: true }
        if (s.deleting && s.chars === 0)
          return { line: (s.line + 1) % lines.length, chars: 0, deleting: false }
        return { ...s, chars: s.chars + (s.deleting ? -1 : 1) }
      })
    }, delay)
    return () => clearTimeout(t)
  }, [enabled, state])

  return enabled ? lines[state.line]!.slice(0, state.chars) : lines[0]!
}

const hints = [
  { key: '⌘K', label: 'palette', run: () => setOpen('palette', true) },
  { key: '`', label: 'terminal', run: () => setOpen('terminal', true) },
  { key: '?', label: 'shortcuts', run: () => setOpen('help', true) },
]

export function TerminalStrip() {
  const text = useTypewriter(useEffects())
  return (
    <section aria-label="whoami" className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col gap-3 border-2 border-border-strong px-4 py-3 font-mono text-sm shadow-hard md:flex-row md:items-center md:justify-between">
        <p className="min-h-[4.5em] sm:min-h-[3em] md:min-h-[1.5em]">
          <span className="font-bold text-accent">{user}</span>:{dir}{' '}
          <span className="sr-only">{lines.join('. ')}</span>
          <span aria-hidden className="caret">
            {text}
          </span>
        </p>
        <ul aria-label="Keyboard shortcuts" className="flex shrink-0 gap-2 text-xs text-muted">
          {hints.map((h) => (
            <li key={h.label}>
              <button
                type="button"
                onClick={h.run}
                className="border border-border-subtle px-2 py-0.5 hover:border-accent hover:text-accent"
              >
                <kbd className="font-bold text-ink">{h.key}</kbd> {h.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
