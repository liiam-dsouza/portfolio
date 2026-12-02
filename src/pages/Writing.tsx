import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Rss, Search } from 'lucide-react'
import { posts, postTopics, postTypes } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { TagFilter } from '@/components/TagFilter'
import { SampleBadge, dotDate } from '@/components/Section'

export function Writing() {
  const [tag, setTag] = useState<string | null>(null)
  const [type, setType] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const shown = posts.filter(
    (p) =>
      (!tag || p.tags.some((t) => t === tag)) &&
      (!type || p.type === type) &&
      (!needle || [p.title, p.summary, ...p.tags].some((s) => s.toLowerCase().includes(needle))),
  )
  return (
    <Page>
      <Seo title="Writing" description="Posts by Liam D'Souza on software, community and teaching tech." />
      <PageHeader
        path="/writing"
        title="Writing"
        intro="Notes and longer posts on software, community and teaching tech."
        meta={
          <a href="/rss.xml" className="inline-flex items-center gap-1 hover:text-accent">
            <Rss className="size-3.5" aria-hidden /> RSS
          </a>
        }
      >
        {posts.length > 0 && (
          <div className="mt-6 flex flex-col gap-4">
            <label className="flex max-w-md items-center gap-2 border-2 border-border-strong px-3 py-2 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
              <Search className="size-4 text-muted" aria-hidden />
              <span className="sr-only">Search posts</span>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="grep posts…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </label>
            {/* Options list only what published posts use, in the vocabulary's order (data/schema.ts) */}
            <TagFilter
              label="type"
              options={postTypes.filter((t) => posts.some((p) => p.type === t))}
              value={type}
              onChange={setType}
            />
            <TagFilter
              label="topic"
              options={postTopics.filter((t) => posts.some((p) => p.tags.includes(t)))}
              value={tag}
              onChange={setTag}
            />
          </div>
        )}
      </PageHeader>
      <p className="sr-only" aria-live="polite">
        {shown.length} posts shown
      </p>
      {shown.length === 0 ? (
        <p className="mt-10 text-muted">// {posts.length ? 'no posts match.' : 'no posts published yet.'}</p>
      ) : (
        <ol className="mt-6">
          {shown.map((p) => (
            <li
              key={p.slug}
              className="grid gap-2 border-b border-border-subtle py-6 sm:grid-cols-[8rem_1fr]"
            >
              <time dateTime={p.date} className="text-sm font-bold text-muted">
                {dotDate(p.date)}
              </time>
              <div>
                <h2 className="text-lg font-bold">
                  <Link to={`/writing/${p.slug}`} className="hover:text-accent">
                    {p.title}
                  </Link>
                </h2>
                <SampleBadge draft={p.draft} />
                <p className="mt-1 font-sans text-muted">{p.summary}</p>
                <p className="mt-2 text-xs text-muted">
                  <span className="font-bold text-ink uppercase">{p.type.replace(/-/g, ' ')}</span> //{' '}
                  {p.readingMinutes} min read // {p.tags.map((t) => `#${t}`).join(' ')}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </Page>
  )
}
