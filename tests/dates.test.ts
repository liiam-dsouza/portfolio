import { describe, expect, it } from 'vitest'
import { daysSince, uptime, yearRange } from '@/lib/dates'

describe('yearRange', () => {
  it('collapses a range within one year', () => expect(yearRange('2025-03-01', '2025-11-30')).toBe('2025'))
  it('shows a multi-year range', () => expect(yearRange('2024-02-01', '2026-06-01')).toBe('2024 — 2026'))
  it('shows ongoing roles', () => expect(yearRange('2026-07-01', null)).toBe('2026 — NOW'))
  it('shows a one-off as its year', () => expect(yearRange('2024-08-01')).toBe('2024'))
  it('handles a missing start', () => expect(yearRange(undefined, null)).toBe('NOW'))
  it('takes a custom separator', () =>
    expect(yearRange('2024-01-01', '2025-01-01', ' → ', 'now')).toBe('2024 → 2025'))
})

describe('uptime', () => {
  const since = '2026-01-01'
  const at = (ms: number) => Date.parse(since) + ms
  it('formats days and h:m:s', () =>
    expect(uptime(since, at(2 * 86_400_000 + 3_723_000))).toBe('2d 01:02:03'))
  it('never goes negative', () => expect(uptime(since, at(-5000))).toBe('0d 00:00:00'))
  it('counts whole days', () => expect(daysSince(since, at(3.5 * 86_400_000))).toBe(3))
})
