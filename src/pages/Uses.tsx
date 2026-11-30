import { uses } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { SampleBadge, SectionHeader } from '@/components/Section'

export function Uses() {
  return (
    <Page>
      <Seo title="Uses" description="Liam D'Souza's hardware, terminal, editor, dotfiles and homelab." />
      <PageHeader path="/uses" title="Uses" intro="Hardware, terminal, editor, dotfiles and homelab." />
      {uses.length === 0 ? (
        <p className="mt-10 text-muted">// inventory coming soon.</p>
      ) : (
        uses.map((g, i) => (
          <section key={g.name} aria-labelledby={`uses-${i}`} className="mt-14">
            <SectionHeader id={`uses-${i}`} n={i + 1} name={g.name.toUpperCase().replaceAll(' ', '_')} />
            <SampleBadge draft={g.draft} />
            <dl className="grid gap-x-10 gap-y-4 md:grid-cols-2">
              {g.items.map((it) => (
                <div key={it.name} className="border-b border-border-subtle pb-3">
                  <dt className="font-bold">
                    {it.url ? (
                      <a href={it.url} target="_blank" rel="noopener" className="hover:text-accent">
                        {it.name}
                      </a>
                    ) : (
                      it.name
                    )}
                  </dt>
                  {it.note && <dd className="mt-1 font-sans text-muted">{it.note}</dd>}
                </div>
              ))}
            </dl>
          </section>
        ))
      )}
    </Page>
  )
}
