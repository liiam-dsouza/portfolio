import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { Workshop } from '@data'
import { Seo } from '@/components/Seo'
import { SampleBadge, dotDate } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { ResourceList } from '@/components/ResourceList'
import { mdxComponents } from '@/components/mdx'

type Props = { workshop: Workshop; Body?: ComponentType<{ components?: Record<string, unknown> }> }

export function WorkshopPage({ workshop: w, Body }: Props) {
  const facts = [
    ['DATE', w.date && dotDate(w.date)],
    ['AUDIENCE', w.audience],
    ['DURATION', w.duration],
    ['LEVEL', w.level],
  ].filter(([, v]) => v)
  return (
    <article className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
      <Seo title={w.title} description={w.summary} type="article" />
      <Link to="/workshops" className="inline-flex items-center gap-1 text-xs font-bold hover:text-accent">
        <ArrowLeft className="size-3.5" aria-hidden /> CD ../WORKSHOPS
      </Link>
      <header className="mt-6 border-b-2 border-border-strong pb-8">
        <SampleBadge draft={w.draft} />
        <h1 className="mt-2 text-h1 font-bold">{w.title}</h1>
        <p className="mt-4 max-w-[68ch] font-sans text-lg text-muted">{w.summary}</p>
        {facts.length > 0 && (
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs">
            {facts.map(([k, v]) => (
              <div key={k} className="flex gap-2">
                <dt className="font-bold text-muted">{k}:</dt>
                <dd className="uppercase">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        {w.topics.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {w.topics.map((t) => (
              <li key={t}>
                <Badge variant="muted">{t}</Badge>
              </li>
            ))}
          </ul>
        )}
      </header>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div className="prose min-w-0">{Body ? <Body components={mdxComponents} /> : <p>{w.summary}</p>}</div>
        {w.resources.length > 0 && (
          <aside aria-labelledby="res-h" className="order-first lg:order-last">
            <h2 id="res-h" className="mb-3 text-sm font-bold tracking-widest">
              RESOURCES
            </h2>
            <ResourceList resources={w.resources} />
          </aside>
        )}
      </div>
    </article>
  )
}
