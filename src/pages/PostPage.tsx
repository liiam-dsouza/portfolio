import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { neighbours, posts, relatedPosts, site, type Post } from '@data'
import { AuthorBlock } from '@/components/AuthorBlock'
import { Seo } from '@/components/Seo'
import { SampleBadge, dotDate } from '@/components/Section'
import { ShareButton } from '@/components/ShareButton'
import { mdxComponents } from '@/components/mdx'

type Props = { post: Post; Body: ComponentType<{ components?: Record<string, unknown> }> }

export function PostPage({ post: p, Body }: Props) {
  // Long posts list only their main sections, so the table of contents stays scannable.
  const toc = p.headings.length > 12 ? p.headings.filter((h) => h.depth === 2) : p.headings
  // posts are newest-first: "prev" in the list is the newer post
  const { prev: newer, next: older } = neighbours(posts, p.slug)
  const url = `${site.url}/writing/${p.slug}`
  const related = relatedPosts(p.slug)
  return (
    <article className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
      <Seo
        title={p.title}
        description={p.summary}
        type="article"
        canonical={p.canonicalUrl}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.summary,
          datePublished: p.date,
          dateModified: p.updated ?? p.date,
          url,
          keywords: p.tags.join(', '),
          author: { '@type': 'Person', name: site.name, url: site.url },
        }}
      />
      <Link to="/writing" className="inline-flex items-center gap-1 text-xs font-bold hover:text-accent">
        <ArrowLeft className="size-3.5" aria-hidden /> CD ../WRITING
      </Link>
      <header className="mt-6 max-w-3xl border-b-2 border-border-strong pb-8">
        <SampleBadge draft={p.draft} />
        <h1 className="mt-2 text-h1 font-bold">{p.title}</h1>
        <p className="mt-4 font-sans text-lg text-muted">{p.summary}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-bold text-muted uppercase">
          <p>
            <time dateTime={p.date}>{dotDate(p.date)}</time>
            {p.updated && (
              <>
                {' '}
                // UPDATED <time dateTime={p.updated}>{dotDate(p.updated)}</time>
              </>
            )}{' '}
            // {p.type.replace(/-/g, ' ')} // {p.readingMinutes} MIN READ //{' '}
            {p.tags.map((t) => `#${t}`).join(' ')}
          </p>
          <ShareButton title={p.title} />
        </div>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_14rem]">
        <div className="prose min-w-0">
          <Body components={mdxComponents} />
        </div>
        {toc.length > 1 && (
          <nav aria-label="On this page" className="order-first lg:order-last">
            <div className="border-2 border-border-strong p-4 text-xs lg:sticky lg:top-20">
              <p className="font-bold tracking-widest text-muted">ON_THIS_PAGE</p>
              <ol className="mt-3 space-y-2">
                {toc.map((h) => (
                  <li key={h.id} className={h.depth === 3 ? 'pl-3' : ''}>
                    <a href={`#${h.id}`} className="hover:text-accent">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}
      </div>

      <AuthorBlock />

      {related.length > 0 && (
        <section aria-labelledby="related-h" className="mt-16 max-w-3xl">
          <h2 id="related-h" className="text-xs font-bold tracking-widest text-muted">
            RELATED_POSTS
          </h2>
          <ul className="mt-3 divide-y divide-border-subtle border-y border-border-subtle">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/writing/${r.slug}`} className="group flex flex-wrap justify-between gap-x-4 py-3">
                  <span className="font-bold group-hover:text-accent">{r.title}</span>
                  <span className="text-xs text-muted uppercase">
                    {r.readingMinutes} MIN // {r.tags.map((t) => `#${t}`).join(' ')}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav
        aria-label="More posts"
        className="mt-16 grid max-w-3xl gap-4 border-t-2 border-border-strong pt-8 sm:grid-cols-2"
      >
        {older ? (
          <Link to={`/writing/${older.slug}`} className="lift border-2 border-border-strong p-4 text-sm">
            <span className="text-xs font-bold text-muted">&lt; OLDER</span>
            <span className="mt-1 block font-bold">{older.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link
            to={`/writing/${newer.slug}`}
            className="lift border-2 border-border-strong p-4 text-right text-sm"
          >
            <span className="text-xs font-bold text-muted">NEWER &gt;</span>
            <span className="mt-1 block font-bold">{newer.title}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
