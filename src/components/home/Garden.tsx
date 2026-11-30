import { Link } from 'react-router-dom'
import { garden } from '@data'
import { Badge } from '@/components/ui/badge'
import { Reveal, SampleBadge, SectionHeader, dotDate } from '@/components/Section'

export function Garden() {
  const items = garden.slice(0, 6)
  if (!items.length) return null
  return (
    <Reveal labelledBy="garden-h" className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
      <SectionHeader
        id="garden-h"
        block="GARDEN"
        n={4}
        name="DIGITAL_GARDEN"
        desc="SNIPPETS, EXPERIMENTS & TILS"
        to="/garden"
        meta={`${garden.length} ENTRIES`}
      />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <li key={g.slug} className="lift relative flex flex-col border-2 border-border-strong">
            <div className="flex flex-wrap items-center gap-2 px-4 pt-4">
              <Badge variant="outline">{g.kind}</Badge>
              {g.language && <Badge variant="muted">{g.language}</Badge>}
              <SampleBadge draft={g.draft} />
            </div>
            <h3 className="px-4 pt-3 font-bold leading-snug">
              {/* Stretched link: the whole card is clickable */}
              <Link to={`/garden/${g.slug}`} className="after:absolute after:inset-0 hover:text-accent">
                {g.title}
              </Link>
            </h3>
            {g.previewHtml && (
              <div
                className="mx-4 mt-3 max-h-40 overflow-hidden border border-border-subtle p-3 text-xs leading-relaxed"
                // Build-time Shiki output from our own /data (escaped by Shiki)
                dangerouslySetInnerHTML={{ __html: g.previewHtml }}
              />
            )}
            <p className="mt-auto px-4 pt-3 pb-4 text-xs text-muted">
              <time dateTime={g.date}>{dotDate(g.date)}</time> // {g.tags.map((t) => `#${t}`).join(' ')}
            </p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
