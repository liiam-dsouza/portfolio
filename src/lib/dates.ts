/**
 * Year range for timeline and community entries.
 * end: null = ongoing ("2024 — NOW"); end omitted = a one-off ("2024");
 * same start and end year collapses to one year ("2025").
 */
export function yearRange(start?: string, end?: string | null, sep = ' — ', ongoing = 'NOW'): string {
  const s = start?.slice(0, 4)
  if (end === undefined) return s ?? ''
  const e = end === null ? ongoing : end.slice(0, 4)
  if (!s || s === e) return e
  return `${s}${sep}${e}`
}

const DAY = 86_400_000
/** Whole days from an ISO date to `now`. */
export const daysSince = (iso: string, now = Date.now()) => Math.floor((now - Date.parse(iso)) / DAY)

/** `412d 03:12:44` since an ISO date. */
export function uptime(since: string, now = Date.now()): string {
  const s = Math.max(0, Math.floor((now - Date.parse(since)) / 1000))
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${Math.floor(s / 86400)}d ${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`
}
