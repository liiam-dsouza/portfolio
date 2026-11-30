import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { site, terminal } from '@data'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '@/components/ui/command'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Toaster } from '@/components/ui/sonner'
import { copyText } from '@/lib/clipboard'
import { search } from '@/lib/search'
import { setEffects, toggleTheme } from '@/lib/prefs'
import { setOpen, useOpen } from '@/lib/ui'
import { shortcutFor } from '@/lib/shortcuts'
import { knownPaths } from '@/routes-list'
import { funActions } from './fun'

type Action = { id: string; label: string; keys?: string; run: () => void }

const randomFortune = () => terminal.fortunes[Math.floor(Math.random() * terminal.fortunes.length)]

const navItems = knownPaths.map((to) => ({ to, label: to === '/' ? 'home' : to.slice(1) }))

/** ⌘K palette (§8.1): plain text searches content and pages, `>` lists commands. */
export default function CommandPalette() {
  const open = useOpen('palette')
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const isCmd = q.startsWith('>')
  const term = (isCmd ? q.slice(1) : q).trim().toLowerCase()
  const match = (s: string) => !term || s.toLowerCase().includes(term)

  const copy = async (text: string, what: string) => {
    if (await copyText(text)) toast(`COPIED ✓ ${what}`)
  }
  const fingerprint = site.pgp.fingerprint?.replace(/\s/g, '')
  const actions: Action[] = [
    { id: 'theme', label: 'toggle theme', keys: 't', run: toggleTheme },
    {
      id: 'effects',
      label: 'toggle effects',
      run: () => setEffects(document.documentElement.dataset.effects === 'off'),
    },
    { id: 'email', label: 'copy email', run: () => void copy(site.email, 'email') },
    ...(fingerprint
      ? [{ id: 'pgp', label: 'copy PGP fingerprint', run: () => void copy(fingerprint, 'PGP fingerprint') }]
      : []),
    ...(site.cv ? [{ id: 'cv', label: 'download CV', run: () => window.open(site.cv!, '_blank') }] : []),
    { id: 'terminal', label: 'open terminal', keys: '`', run: () => setOpen('terminal', true) },
    { id: 'help', label: 'keyboard shortcuts', keys: '?', run: () => setOpen('help', true) },
    ...(site.repo
      ? [{ id: 'source', label: 'view source', run: () => window.open(site.repo, '_blank', 'noopener') }]
      : []),
  ]
  const fun: Action[] = [
    {
      id: 'fortune',
      label: 'fortune',
      run: () => toast(randomFortune()),
    },
    ...funActions(),
  ]

  const results = isCmd ? [] : search(term)
  const nav = navItems.filter((n) => match(n.label) || match(n.to))
  const showCommands = isCmd || !term
  const acts = showCommands ? actions.filter((a) => match(a.label)) : []
  const funs = showCommands ? fun.filter((a) => match(a.label)) : []

  function close(next?: () => void) {
    setOpen('palette', false)
    setQ('')
    next?.()
  }

  const item = (key: string, label: ReactNode, onSelect: () => void, keys?: string) => (
    <CommandItem key={key} value={key} onSelect={() => close(onSelect)}>
      {label}
      {keys && <CommandShortcut>{keys}</CommandShortcut>}
    </CommandItem>
  )

  return (
    <>
      {/* Toasts are only raised from palette actions, so the toaster ships in this chunk. */}
      <Toaster position="bottom-left" />
      <Dialog open={open} onOpenChange={(o) => (o ? setOpen('palette', true) : close())}>
        <DialogContent
          className="top-[12%] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl"
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">Command palette</DialogTitle>
          <DialogDescription className="sr-only">
            Type to search content and pages, or start with &gt; for commands.
          </DialogDescription>
          <Command shouldFilter={false} loop>
            <CommandInput value={q} onValueChange={setQ} placeholder="search, or > for commands" />
            <CommandList className="max-h-[60vh]">
              <CommandEmpty>bash: {q}: no results</CommandEmpty>
              {results.length > 0 && (
                <CommandGroup heading="CONTENT">
                  {results.map((r) =>
                    item(
                      `c:${r.route}:${r.title}`,
                      <>
                        <span className="w-20 shrink-0 text-[11px] text-muted uppercase">{r.kind}</span>
                        <span className="truncate">{r.title}</span>
                      </>,
                      () => navigate(r.route),
                    ),
                  )}
                </CommandGroup>
              )}
              {nav.length > 0 && (
                <CommandGroup heading="NAVIGATE">
                  {nav.map((n) => item(`n:${n.to}`, <>cd {n.to}</>, () => navigate(n.to), shortcutFor(n.to)))}
                </CommandGroup>
              )}
              {acts.length > 0 && (
                <CommandGroup heading="ACTIONS">
                  {acts.map((a) => item(`a:${a.id}`, a.label, a.run, a.keys))}
                </CommandGroup>
              )}
              {funs.length > 0 && (
                <CommandGroup heading="FUN">
                  {funs.map((a) => item(`f:${a.id}`, a.label, a.run, a.keys))}
                </CommandGroup>
              )}
            </CommandList>
            <p className="border-t border-border-subtle px-4 py-2 text-[11px] text-muted">
              ↑↓ navigate · ↵ select · esc close · start with &gt; for commands
            </p>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  )
}
