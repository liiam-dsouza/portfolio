import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { garden, neighbours, type GardenEntry } from '@data'
import { Seo } from '@/components/Seo'
import { SampleBadge, dotDate } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { mdxComponents } from '@/components/mdx'

type Props = { entry: GardenEntry; Body: ComponentType<{ components?: Record<string, unknown> }> }

export function GardenPage({ entry: g, Body }: Props) {
  const { prev: newer, next: older } = neighbours(garden, g.slug)
  return (
    <article className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 sm:pt-16">
      <Seo title={g.title} description={`${g.kind}: ${g.title}`} type="article" />
      <Link to="/garden" className="inline-flex items-center gap-1 text-xs font-bold hover:text-accent">
        <ArrowLeft className="size-3.5" aria-hidden /> CD ../GARDEN
      </Link>
      <header className="mt-6 border-b-2 border-border-strong pb-6">
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{g.kind}</Badge>
          {g.language && <Badge variant="muted">{g.language}</Badge>}
          <SampleBadge draft={g.draft} />
        </div>
        <h1 className="mt-4 text-h1 font-bold">{g.title}</h1>
        <p className="mt-4 text-xs text-muted">
          <time dateTime={g.date}>{dotDate(g.date)}</time> // {g.tags.map((t) => `#${t}`).join(' ')}
        </p>
        {(g.demo || g.repo) && (
          <p className="mt-4 flex gap-6 text-xs font-bold">
            {g.demo && (
              <a
                href={g.demo}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 hover:text-accent"
              >
                DEMO <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            )}
            {g.repo && (
              <a
                href={g.repo}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 hover:text-accent"
              >
                SRC <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            )}
          </p>
        )}
      </header>
      {g.previewHtml && (
        <div className="mt-8">
          <mdxComponents.pre
            className="shiki"
            dangerouslySetInnerHTML={{ __html: g.previewHtml.replace(/^<pre[^>]*>|<\/pre>$/g, '') }}
          />
        </div>
      )}
      <div className="prose mt-8">
        <Body components={mdxComponents} />
      </div>
      <nav
        aria-label="More garden entries"
        className="mt-16 flex justify-between gap-4 border-t-2 border-border-strong pt-6 text-sm font-bold"
      >
        {older ? (
          <Link to={`/garden/${older.slug}`} className="hover:text-accent">
            &lt; {older.title}
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link to={`/garden/${newer.slug}`} className="text-right hover:text-accent">
            {newer.title} &gt;
          </Link>
        )}
      </nav>
    </article>
  )
}
