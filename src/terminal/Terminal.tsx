import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { terminal } from '@data'
import { unlock } from '@/lib/achievements'
import { copyText } from '@/lib/clipboard'
import { useEffects } from '@/lib/prefs'
import { cn } from '@/lib/utils'
import { buildFs, complete, displayPath, run, type Ctx, type LineKind } from './commands'

type Line = { id: number; kind: LineKind | 'in'; text: string }

const kindClass: Record<Line['kind'], string> = {
  in: 'text-ink',
  out: 'text-ink',
  err: 'text-[#c00020] dark:text-[#ff8a99]',
  accent: 'text-accent',
  muted: 'text-muted',
}

class Cancelled extends Error {}

/** JetBrains Mono's web subsets lack box-drawing/block glyphs (U+2500–259F), so the browser borrows
 *  narrower ones. Pin each to one character cell so ASCII art like the neofetch logo stays aligned. */
const BOX = /[\u2500-\u259f]/
const cells = (text: string) =>
  BOX.test(text)
    ? text.split(/([\u2500-\u259f])/).map((part, i) =>
        i % 2 ? (
          <span key={i} className="inline-block w-[1ch] text-center">
            {part}
          </span>
        ) : (
          part
        ),
      )
    : text

let nextId = 0
const mk = (kind: Line['kind'], text: string): Line => ({ id: nextId++, kind, text })

/**
 * Interactive terminal (§8.3). Used full-page and in the docked drawer.
 * Never traps focus: Esc calls onEscape, Tab completes only while text is typed.
 */
export function Terminal({ mode, onEscape }: { mode: 'page' | 'drawer'; onEscape?: () => void }) {
  const navigate = useNavigate()
  const effects = useEffects()
  const fs = useMemo(() => buildFs(), [])

  const [lines, setLines] = useState<Line[]>(() => terminal.motd.map((t) => mk('muted', t)))
  const [value, setValue] = useState('')
  const [cwd, setCwd] = useState<string[]>([])
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const cancelRef = useRef(false)
  const trapRef = useRef<((line: string) => boolean) | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [lines])

  useEffect(() => {
    if (mode === 'drawer') inputRef.current?.focus()
  }, [mode])

  const prompt = `${terminal.prompt.split(':')[0]}:${displayPath(cwd)}$`

  async function execute(line: string) {
    unlock('terminal')
    setLines((ls) => [...ls, mk('in', `${prompt} ${line}`)])
    if (trapRef.current) {
      if (trapRef.current(line)) trapRef.current = null
      return
    }
    if (line.trim()) setHistory((h) => [...h, line])
    setHistIdx(null)
    cancelRef.current = false
    setBusy(true)
    const ctx: Ctx = {
      print: (t, kind = 'out') =>
        setLines((ls) => [...ls, ...(Array.isArray(t) ? t : [t]).map((x) => mk(kind, x))]),
      frame: (t) => {
        const text = Array.isArray(t) ? t.join('\n') : t
        setLines((ls) => [...ls.slice(0, -1), mk('out', text)])
      },
      clear: () => setLines([]),
      navigate: (to) => navigate(to),
      close: () => onEscape?.(),
      copy: copyText,
      sleep: (ms) =>
        new Promise((resolve, reject) => {
          if (cancelRef.current) return reject(new Cancelled())
          if (!effects) return resolve()
          setTimeout(() => (cancelRef.current ? reject(new Cancelled()) : resolve()), ms)
        }),
      trap: (h) => (trapRef.current = h),
      cwd,
      setCwd,
      history: [...history, line],
      fs,
      mode,
    }
    try {
      await run(ctx, line)
    } catch (e) {
      if (!(e instanceof Cancelled)) ctx.print(String(e), 'err')
    } finally {
      setBusy(false)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      e.preventDefault()
      return onEscape ? onEscape() : inputRef.current?.blur()
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault()
      cancelRef.current = true
      trapRef.current = null
      setLines((ls) => [...ls, mk('in', `${prompt} ${value}`), mk('muted', '^C')])
      return setValue('')
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault()
      return setLines([])
    }
    if (busy) return
    if (e.key === 'Enter') {
      e.preventDefault()
      const v = value
      setValue('')
      void execute(v)
    } else if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      const i = histIdx === null ? history.length - 1 : Math.max(0, histIdx - 1)
      setHistIdx(i)
      setValue(history[i]!)
    } else if (e.key === 'ArrowDown' && histIdx !== null) {
      e.preventDefault()
      const i = histIdx + 1
      setHistIdx(i >= history.length ? null : i)
      setValue(i >= history.length ? '' : history[i]!)
    } else if (e.key === 'Tab' && value.trim()) {
      // Only intercept Tab with text typed, so keyboard users can still Tab out.
      e.preventDefault()
      const r = complete(fs, cwd, value)
      setValue(r.value)
      if (r.options.length)
        setLines((ls) => [...ls, mk('in', `${prompt} ${value}`), mk('muted', r.options.join('   '))])
    }
  }

  return (
    <div
      className={cn('flex h-full min-h-0 flex-col font-mono text-sm', mode === 'page' && 'min-h-[60vh]')}
      onClick={() => window.getSelection()?.isCollapsed && inputRef.current?.focus()}
    >
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        className="min-h-0 flex-1 overflow-y-auto p-4"
      >
        {lines.map((l) => (
          <pre
            key={l.id}
            // Art lines get terminal-tight leading so block glyphs touch row to row
            className={cn(
              'break-words whitespace-pre-wrap',
              BOX.test(l.text) && 'leading-[1.2]',
              kindClass[l.kind],
            )}
          >
            {l.text ? cells(l.text) : ' '}
          </pre>
        ))}
        <label className="flex items-baseline gap-2">
          <span className="shrink-0 font-bold text-accent">{prompt}</span>
          <span className="sr-only">Command</span>
          <span className="relative min-w-0 flex-1">
            {/* Visible mirror with a block cursor; the real input sits on top, transparent. */}
            <span aria-hidden className="break-all whitespace-pre-wrap">
              {value}
              <span
                className={cn(
                  'inline-block w-[0.6em] bg-accent align-[-0.15em]',
                  effects && 'animate-[caret-blink_1.06s_steps(1)_infinite]',
                )}
              >
                &nbsp;
              </span>
            </span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              aria-busy={busy}
              className="absolute inset-0 w-full bg-transparent text-transparent caret-transparent outline-none"
            />
          </span>
        </label>
      </div>
      {terminal.quick.length > 0 && (
        <div
          className="flex gap-2 overflow-x-auto border-t border-border-subtle px-4 py-2 sm:hidden"
          aria-label="Quick commands"
        >
          {terminal.quick.map((q) => (
            <button
              key={q}
              type="button"
              disabled={busy}
              onClick={() => void execute(q)}
              className="shrink-0 border border-border-subtle px-2 py-1 text-xs font-bold hover:border-accent hover:text-accent"
            >
              {q}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
