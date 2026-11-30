import { Link } from 'react-router-dom'
import { posts } from '@data'
import { ColumnHeader, SampleBadge, dotDate } from '@/components/Section'

export function RecentWriting() {
  const items = posts.slice(0, 4)
  if (!items.length) return null
  return (
    <div>
      <ColumnHeader
        id="writing-h"
        title="RECENT WRITING"
        to="/writing"
        meta={<span className="text-accent">{posts.length} POSTS</span>}
      />
      <ol>
        {items.map((p, i) => (
          <li key={p.slug} className="flex gap-3 border-b border-border-subtle py-4 first:pt-0">
            <span className="font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="font-bold leading-snug">
                <Link to={`/writing/${p.slug}`} className="hover:text-accent">
                  {p.title}
                </Link>
              </h3>
              <SampleBadge draft={p.draft} />
              <p className="mt-1 text-sm text-muted">
                <time dateTime={p.date}>{dotDate(p.date)}</time> // {p.readingMinutes} min read //{' '}
                <Link
                  to={`/writing/${p.slug}`}
                  className="font-bold text-accent hover:underline"
                  tabIndex={-1}
                  aria-hidden
                >
                  READ &gt;
                </Link>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
