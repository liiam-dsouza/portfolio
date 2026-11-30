/** Global open/closed state for overlays (palette, terminal drawer, shortcuts help). */
import { useSyncExternalStore } from 'react'

type Overlay = 'palette' | 'terminal' | 'help'
const state: Record<Overlay, boolean> = { palette: false, terminal: false, help: false }
/** Overlays opened at least once (their lazy chunk is loaded and stays mounted). */
const seen: Record<Overlay, boolean> = { palette: false, terminal: false, help: false }
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

export function setOpen(o: Overlay, open: boolean) {
  if (state[o] === open) return
  state[o] = open
  if (open) seen[o] = true
  emit()
}
export const toggle = (o: Overlay) => setOpen(o, !state[o])
export const isOpen = (o: Overlay) => state[o]
export const useOpen = (o: Overlay) =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => state[o],
    () => false,
  )

export const useSeen = (o: Overlay) =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => seen[o],
    () => false,
  )

/* Keyboard shortcuts on/off (persisted). */
const SHORTCUTS = 'shortcuts'
let shortcutsOn = true
try {
  shortcutsOn = typeof localStorage === 'undefined' || localStorage.getItem(SHORTCUTS) !== 'off'
} catch {
  /* storage blocked */
}
export const shortcutsEnabled = () => shortcutsOn
export function setShortcuts(on: boolean) {
  shortcutsOn = on
  try {
    localStorage.setItem(SHORTCUTS, on ? 'on' : 'off')
  } catch {
    /* storage blocked */
  }
  emit()
}
export const useShortcutsEnabled = () =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => shortcutsOn,
    () => true,
  )
