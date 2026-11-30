/**
 * Theme + effects preferences. State lives on <html> (set pre-paint by the
 * inline script in index.html) and in localStorage; React subscribes here.
 */
import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const listeners = new Set<() => void>()
const subscribe = (l: () => void) => (listeners.add(l), () => listeners.delete(l))
const emit = () => listeners.forEach((l) => l())
const store = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v)
  } catch {
    /* private mode: preference just won't persist */
  }
}

const getTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

// shortcut: no live follow of OS theme changes after load; add a matchMedia listener if wanted.
export function setTheme(t: Theme) {
  document.documentElement.classList.toggle('dark', t === 'dark')
  store('theme', t)
  emit()
}
export const toggleTheme = () => setTheme(getTheme() === 'dark' ? 'light' : 'dark')
export const useTheme = () => useSyncExternalStore(subscribe, getTheme, (): Theme => 'light')

/** The user's EFFECTS switch (persisted). */
const getEffectsPref = () => document.documentElement.dataset.effects !== 'off'
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function setEffects(on: boolean) {
  if (on) delete document.documentElement.dataset.effects
  else document.documentElement.dataset.effects = 'off'
  store('effects', on ? 'on' : 'off')
  emit()
}
export const useEffectsPref = () => useSyncExternalStore(subscribe, getEffectsPref, () => true)
/** True only when the switch is on AND the OS doesn't ask for reduced motion. Off during SSR. */
export const useEffects = () =>
  useSyncExternalStore(
    subscribe,
    () => getEffectsPref() && !reducedMotion(),
    () => false,
  )

/* Hidden themes (Konami). html[data-alt] overrides the colour tokens; set pre-paint in index.html. */
export type AltTheme = 'phosphor' | 'amber'
const getAlt = () => (document.documentElement.dataset.alt as AltTheme | undefined) ?? null
export function setAlt(t: AltTheme | null) {
  if (t) document.documentElement.dataset.alt = t
  else delete document.documentElement.dataset.alt
  store('altTheme', t ?? '')
  emit()
}
export const useAlt = () => useSyncExternalStore(subscribe, getAlt, () => null)
export const altUnlocked = () => {
  try {
    return localStorage.getItem('altUnlocked') === '1'
  } catch {
    return false
  }
}
export const unlockAlt = () => store('altUnlocked', '1')
