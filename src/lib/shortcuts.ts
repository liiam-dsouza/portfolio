/** Keyboard shortcuts (§8.2). Disabled while typing and when switched off in the help overlay. */
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toggleTheme } from '@/lib/prefs'
import { isOpen, setOpen, shortcutsEnabled, toggle } from '@/lib/ui'

export const goShortcuts = [
  { key: 'h', to: '/', label: 'home' },
  { key: 'p', to: '/projects', label: 'projects' },
  { key: 'w', to: '/writing', label: 'writing' },
  { key: 's', to: '/speaking', label: 'speaking' },
  { key: 'k', to: '/workshops', label: 'workshops' },
  { key: 'd', to: '/garden', label: 'garden' },
  { key: 'a', to: '/about', label: 'about' },
  { key: 'c', to: '/contact', label: 'contact' },
  { key: 'u', to: '/uses', label: 'uses' },
] as const

export const otherShortcuts = [
  { keys: '⌘K / Ctrl+K', label: 'command palette' },
  { keys: '/', label: 'search' },
  { keys: '`', label: 'toggle terminal' },
  { keys: 't', label: 'toggle theme' },
  { keys: '?', label: 'this help' },
  { keys: 'Esc', label: 'close' },
] as const

export const shortcutFor = (to: string) => {
  const s = goShortcuts.find((g) => g.to === to)
  return s ? `g ${s.key}` : undefined
}

const typing = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))

export function useShortcuts() {
  const navigate = useNavigate()
  useEffect(() => {
    let pendingG = 0
    function onKey(e: KeyboardEvent) {
      // ⌘K / Ctrl+K works everywhere, even in inputs.
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        return toggle('palette')
      }
      if (!shortcutsEnabled() || typing(e.target) || e.metaKey || e.ctrlKey || e.altKey) return
      if (isOpen('palette') || isOpen('help')) return
      const now = Date.now()
      if (now - pendingG < 1000) {
        pendingG = 0
        const go = goShortcuts.find((g) => g.key === e.key)
        if (go) {
          e.preventDefault()
          navigate(go.to)
        }
        return
      }
      switch (e.key) {
        case 'g':
          pendingG = now
          break
        case 't':
          toggleTheme()
          break
        case '/':
          e.preventDefault()
          setOpen('palette', true)
          break
        case '`':
          e.preventDefault()
          toggle('terminal')
          break
        case '?':
          setOpen('help', true)
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])
}
