import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { workshops } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { SampleBadge } from '@/components/Section'
import { Badge } from '@/components/ui/badge'

export function Workshops() {
  return (
    <Page>
      <Seo
        title="Workshops"
        description="Hands-on workshops by Liam D'Souza, with downloadable guides and starter code."
      />
      <PageHeader
        path="/workshops"
        title="Workshops"
        intro="Hands-on sessions I've run, with the guides, slides and starter code to follow along."
      />
      {workshops.length === 0 ? (
        <p className="mt-10 text-muted">// no workshops published yet.</p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {workshops.map((w) => (
            <li key={w.slug} className="lift relative flex flex-col border-2 border-border-strong p-6">
              <div className="flex flex-wrap gap-2">
                {w.featured && <Badge variant="accent">WORKSHOP INTENSIVE</Badge>}
                {w.level && <Badge variant="outline">{w.level}</Badge>}
                <SampleBadge draft={w.draft} />
              </div>
              <h2 className="mt-4 text-xl font-bold">
                <Link to={`/workshops/${w.slug}`} className="after:absolute after:inset-0 hover:text-accent">
                  {w.title}
                </Link>
              </h2>
              <p className="mt-2 font-sans text-muted">{w.summary}</p>
              <p className="mt-auto pt-6 text-xs font-bold text-muted uppercase">
                {[w.audience, w.duration, `${w.resources.length} resources`].filter(Boolean).join(' // ')}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent">
                OPEN <ArrowRight className="size-4" aria-hidden />
              </span>
            </li>
          ))}
        </ul>
      )}
    </Page>
  )
}
