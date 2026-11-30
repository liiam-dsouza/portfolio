import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Badge } from '@/components/ui/badge'
import { useEffects } from '@/lib/prefs'
import { cn } from '@/lib/utils'
import { showDrafts } from '@data'

/** `[BLOCK] NN_NAME // DESCRIPTION ……… META` with a rule beneath (§3.3). */
export function SectionHeader({
  id,
  block,
  n,
  name,
  desc,
  meta,
  to,
}: {
  id: string
  block?: string
  n?: number
  name: string
  desc?: string
  meta?: ReactNode
  to?: string
}) {
  const label = `${n ? String(n).padStart(2, '0') + '_' : ''}${name}`
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-border-subtle pb-3">
      <h2
        id={id}
        className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold tracking-widest uppercase sm:text-base"
      >
        {block && <span className="bg-accent px-2 py-0.5 text-on-accent">{block}</span>}
        {to ? (
          <Link to={to} className="hover:text-accent">
            {label}
          </Link>
        ) : (
          <span>{label}</span>
        )}
        {desc && <span className="text-muted">// {desc}</span>}
      </h2>
      {meta && <div className="text-xs font-bold tracking-widest text-muted uppercase">{meta}</div>}
    </div>
  )
}

/** Black filled tab header used by the three-column row (04-inspo). */
export function ColumnHeader({
  id,
  title,
  meta,
  to,
}: {
  id: string
  title: string
  meta?: ReactNode
  to: string
}) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <h2
        id={id}
        className="bg-ink px-3 py-1.5 text-base font-bold tracking-wider text-bg uppercase sm:text-lg"
      >
        <Link to={to} className="hover:underline">
          {title}
        </Link>
      </h2>
      {meta && <div className="text-xs font-bold tracking-wider uppercase sm:text-sm">{meta}</div>}
    </div>
  )
}

/** Section that fades up once when scrolled into view. Visible without JS / with effects off. */
export function Reveal({
  className,
  children,
  labelledBy,
}: {
  className?: string
  children: ReactNode
  labelledBy: string
}) {
  const effects = useEffects()
  return (
    <motion.section
      aria-labelledby={labelledBy}
      className={className}
      initial={false}
      whileInView={effects ? { opacity: [0, 1], y: [12, 0] } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  )
}

/** Left accent rule + pale surface + mono accent text (the CORE BENCHMARK strip). */
export function Callout({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'border-l-3 border-accent bg-surface-accent px-3 py-2 text-sm font-bold text-accent',
        className,
      )}
    >
      {children}
    </p>
  )
}

/** Marks draft/SAMPLE entries; only ever rendered when drafts are visible (dev / preview:samples). */
export function SampleBadge({ draft }: { draft?: boolean }) {
  if (!draft || !showDrafts) return null
  return <Badge variant="sample">SAMPLE // DRAFT</Badge>
}

/** 2026-04-14 → 2026.04.14 */
export const dotDate = (iso: string) => iso.replaceAll('-', '.')
/** 2026-05-20 → May 2026 */
export const monthYear = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-AU', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
