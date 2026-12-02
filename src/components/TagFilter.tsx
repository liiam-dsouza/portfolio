import { cn } from '@/lib/utils'

/** Single-select chip filter. `null` = ALL. Client-only state (prerender shows everything). */
export function TagFilter({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string | null
  onChange: (v: string | null) => void
}) {
  if (options.length < 2) return null
  const chip = (active: boolean) =>
    cn(
      'border px-2.5 py-1 text-xs font-bold uppercase transition-colors',
      active ? 'border-accent bg-surface-accent text-accent' : 'border-border-subtle hover:border-ink',
    )
  return (
    <div role="group" aria-label={`Filter by ${label}`} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-bold tracking-widest text-muted uppercase">{label}:</span>
      <button
        type="button"
        aria-pressed={value === null}
        className={chip(value === null)}
        onClick={() => onChange(null)}
      >
        ALL
      </button>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          className={chip(value === o)}
          onClick={() => onChange(o)}
        >
          {o.replace(/-/g, ' ')}
        </button>
      ))}
    </div>
  )
}

/** Unique, sorted values across a list. */
export const uniq = (xs: (string | undefined)[]) => [...new Set(xs.filter(Boolean) as string[])].sort()
