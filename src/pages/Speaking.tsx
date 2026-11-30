import { talks } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { SampleBadge, monthYear } from '@/components/Section'
import { Badge } from '@/components/ui/badge'

export function Speaking() {
  return (
    <Page>
      <Seo title="Speaking" description="Talks, panels and events Liam D'Souza has spoken at or hosted." />
      <PageHeader
        path="/speaking"
        title="Speaking"
        intro="Talks, panels and events I've spoken at, hosted or MC'd."
      />
      {talks.length === 0 ? (
        <p className="mt-10 text-muted">// no talks published yet.</p>
      ) : (
        <ol className="mt-6">
          {talks.map((t) => (
            <li
              key={t.event + t.date}
              className="grid gap-6 border-b border-border-subtle py-8 md:grid-cols-[1fr_18rem] md:items-start"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{t.role}</Badge>
                  <time dateTime={t.date} className="text-sm font-bold text-accent">
                    {monthYear(t.date)}
                  </time>
                  {t.location && <span className="text-sm text-muted">// {t.location}</span>}
                  <SampleBadge draft={t.draft} />
                </div>
                <h2 className="mt-3 text-lg font-bold uppercase">{t.event}</h2>
                <p className="mt-1 text-lg">{t.talkTitle}</p>
                {t.abstract && <p className="mt-3 max-w-[68ch] font-sans text-muted">{t.abstract}</p>}
                {(t.slides || t.recording || t.links?.length) && (
                  <p className="mt-4 flex flex-wrap gap-5 text-sm font-bold">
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
                    {t.links?.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="underline underline-offset-4 hover:text-accent"
                      >
                        {l.label}
                      </a>
                    ))}
                  </p>
                )}
              </div>
              {t.image && (
                <figure className="border-2 border-border-strong p-1.5">
                  <img
                    src={t.image.src}
                    alt={t.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover grayscale"
                  />
                  {t.image.caption && (
                    <figcaption className="mt-1 text-xs text-muted uppercase">{t.image.caption}</figcaption>
                  )}
                </figure>
              )}
            </li>
          ))}
        </ol>
      )}
    </Page>
  )
}
