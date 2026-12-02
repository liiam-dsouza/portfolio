/** "You've found N/M secrets" (§9 tier 2). Stored per browser; announced with a toast when the egg layer is loaded. */
import { useSyncExternalStore } from 'react'
import { toast } from 'sonner'
import { eggs } from '@data'

const KEY = 'achievements'
const EVENT = 'achievement'
const read = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[]
  } catch {
    return []
  }
}

export const found = () => read().filter((id) => eggs.achievements.some((a) => a.id === id))

/** Live list of found ids; empty during SSR and hydration. */
const subscribe = (l: () => void) => (addEventListener(EVENT, l), () => removeEventListener(EVENT, l))
const snapshot = () => found().join()
export const useFound = () => {
  const s = useSyncExternalStore(subscribe, snapshot, () => '')
  return s ? s.split(',') : []
}

export function unlock(id: string) {
  const have = read()
  if (have.includes(id)) return
  const a = eggs.achievements.find((x) => x.id === id)
  if (!a) return
  try {
    localStorage.setItem(KEY, JSON.stringify([...have, id]))
  } catch {
    /* storage blocked */
  }
  toast(`ACHIEVEMENT ✓ ${a.label} (${have.length + 1}/${eggs.achievements.length})`)
  dispatchEvent(new Event(EVENT))
  const now = found()
  if (eggs.achievements.every((x) => x.id === 'completionist' || now.includes(x.id))) unlock('completionist')
}
