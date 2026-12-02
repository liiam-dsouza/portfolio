import { colophon, site } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { SectionHeader } from '@/components/Section'

export function Colophon() {
  return (
    <Page>
      <Seo title="Colophon" description="How liamdsouza.com is built." />
      <PageHeader path="/colophon" title="Colophon" />
      <div className="prose mt-10">
        {colophon.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <section aria-labelledby="stack-h" className="mt-16">
        <SectionHeader id="stack-h" n={1} name="STACK" />
        <dl className="grid max-w-3xl gap-y-3">
          {colophon.stack.map((s) => (
            <div
              key={s.label}
              className="grid gap-1 border-b border-border-subtle pb-3 sm:grid-cols-[10rem_1fr]"
            >
              <dt className="text-xs font-bold tracking-widest text-muted">{s.label}</dt>
              <dd>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener" className="hover:text-accent">
                    {s.value}
                  </a>
                ) : (
                  s.value
                )}
              </dd>
            </div>
          ))}
          {site.repo && (
            <div className="grid gap-1 border-b border-border-subtle pb-3 sm:grid-cols-[10rem_1fr]">
              <dt className="text-xs font-bold tracking-widest text-muted">SOURCE</dt>
              <dd>
                <a href={site.repo} target="_blank" rel="noopener" className="text-accent underline">
                  {site.repo.replace(/^https?:\/\//, '')}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </section>

      {colophon.changelog.length > 0 && (
        <section aria-labelledby="changelog-h" className="mt-16">
          <SectionHeader id="changelog-h" n={2} name="CHANGELOG" />
          <ol className="max-w-3xl space-y-2 font-mono text-sm">
            {colophon.changelog.map((c) => (
              <li key={c.date + c.text} className="grid gap-x-4 sm:grid-cols-[6.5rem_1fr]">
                <time dateTime={c.date} className="text-muted">
                  {c.date}
                </time>
                <span>
                  {c.url ? (
                    <a href={c.url} className="hover:text-accent">
                      {c.text}
                    </a>
                  ) : (
                    c.text
                  )}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </Page>
  )
}
