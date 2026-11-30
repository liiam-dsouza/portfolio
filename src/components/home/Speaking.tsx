import { talks } from '@data'
import { ColumnHeader, SampleBadge, monthYear } from '@/components/Section'

export function Speaking() {
  if (!talks.length) return null
  const years = talks.map((t) => t.date.slice(0, 4))
  const range = [...new Set([years.at(-1), years[0]])].join('–')
  const featured = talks.find((t) => t.featured && t.image)

  return (
    <div>
      <ColumnHeader
        id="speaking-h"
        title="SPEAKING"
        to="/speaking"
        meta={<span className="text-muted">{range}</span>}
      />
      {featured?.image && (
        <figure className="relative mb-6 border-2 border-border-strong p-1.5">
          <img
            src={featured.image.src}
            alt={featured.image.alt}
            loading="lazy"
            decoding="async"
            className="aspect-video w-full object-cover grayscale"
          />
          {featured.image.caption && (
            <figcaption className="absolute bottom-1.5 left-1.5 bg-ink/80 px-2 py-1 text-xs text-bg uppercase">
              {featured.image.caption}
            </figcaption>
          )}
        </figure>
      )}
      <ul>
        {talks.slice(0, 3).map((t) => (
          <li key={t.event + t.date} className="border-b border-border-subtle py-4 first:pt-0">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-bold uppercase">{t.event}</h3>
              <time dateTime={t.date} className="shrink-0 text-sm font-bold text-accent">
                {monthYear(t.date)}
              </time>
            </div>
            <SampleBadge draft={t.draft} />
            <p className="mt-1 text-muted">{t.talkTitle}</p>
            {(t.slides || t.recording) && (
              <p className="mt-2 flex gap-5 text-sm">
                {t.slides && (
                  <a href={t.slides} className="underline underline-offset-4 hover:text-accent">
                    SLIDES.PDF
                  </a>
                )}
                {t.recording && (
                  <a
                    href={t.recording}
                    target="_blank"
                    rel="noopener"
                    className="underline underline-offset-4 hover:text-accent"
                  >
                    STREAM.REC
                  </a>
                )}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
