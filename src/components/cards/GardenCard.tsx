import { Link } from 'react-router-dom'
import type { GardenEntry } from '@data'
import { Badge } from '@/components/ui/badge'
import { SampleBadge, dotDate } from '@/components/Section'

export function GardenCard({ g }: { g: GardenEntry }) {
  return (
    <li className="lift relative flex min-w-0 flex-col border-2 border-border-strong">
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
  )
}
