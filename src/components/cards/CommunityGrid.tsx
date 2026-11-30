import { ArrowUpRight } from 'lucide-react'
import type { CommunityRole } from '@data'
import { SampleBadge } from '@/components/Section'

export function CommunityGrid({ roles }: { roles: CommunityRole[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {roles.map((c) => (
        <li key={c.code} className="lift flex flex-col border-2 border-border-strong p-5">
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs font-bold tracking-wider break-all text-accent">{c.code}</p>
            {c.featured && <span aria-hidden className="mt-0.5 size-2 shrink-0 bg-accent" />}
          </div>
          <SampleBadge draft={c.draft} />
          <h3 className="mt-4 font-bold leading-snug">{c.role}</h3>
          <p className="mt-1 text-sm text-muted">{c.org}</p>
          {(c.start || c.end) && (
            <p className="mt-1 text-xs text-muted">
              {c.start?.slice(0, 4)} — {c.end ? c.end.slice(0, 4) : 'NOW'}
            </p>
          )}
          {c.summary && <p className="mt-3 text-sm">{c.summary}</p>}
          {c.url && (
            <a
              href={c.url}
              target="_blank"
              rel="noopener"
              className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold hover:text-accent"
            >
              VISIT <ArrowUpRight className="size-3.5" aria-hidden />
              <span className="sr-only">{c.org}</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}
