import { ArrowUpRight } from 'lucide-react'
import { community } from '@data'
import { Reveal, SampleBadge, SectionHeader } from '@/components/Section'

export function Community() {
  if (!community.length) return null
  return (
    <Reveal labelledBy="community-h" className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
      <SectionHeader
        id="community-h"
        block="ORG"
        n={3}
        name="COMMUNITY"
        desc="LEADERSHIP & ROLES"
        to="/community"
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {community.map((c) => (
          <li key={c.code} className="lift flex flex-col border-2 border-border-strong p-5">
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-bold tracking-wider break-all text-accent">{c.code}</p>
              {c.featured && <span aria-hidden className="mt-0.5 size-2 shrink-0 bg-accent" />}
            </div>
            <SampleBadge draft={c.draft} />
            <h3 className="mt-4 font-bold leading-snug">{c.role}</h3>
            <p className="mt-1 text-sm text-muted">{c.org}</p>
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
    </Reveal>
  )
}
