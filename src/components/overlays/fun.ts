/** Palette "FUN" entries: easter eggs (§9). Hidden themes appear once the Konami code is entered. */
import { eggs } from '@data'
import { altUnlocked, setAlt } from '@/lib/prefs'

type Fun = { id: string; label: string; keys?: string; run: () => void }

export function funActions(navigate: (to: string) => void): Fun[] {
  const fire = (name: string) => () => dispatchEvent(new Event(name))
  return [
    { id: 'rocket', label: 'launch rocket', run: fire('egg:rocket') },
    { id: 'screensaver', label: 'screensaver', run: fire('egg:screensaver') },
    { id: 'achievements', label: 'achievements', run: () => navigate('/achievements') },
    ...(altUnlocked()
      ? [
          ...eggs.altThemes.map((t) => ({ id: `alt-${t.id}`, label: t.label, run: () => setAlt(t.id) })),
          { id: 'alt-off', label: 'theme: default', run: () => setAlt(null) },
        ]
      : []),
  ]
}
