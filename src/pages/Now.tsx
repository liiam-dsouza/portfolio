import { now } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'

export function Now() {
  return (
    <Page>
      <Seo title="Now" description="What Liam D'Souza is focused on right now." />
      <PageHeader
        path="/now"
        title="Now"
        intro="What I'm focused on at the moment."
        meta={
          <>
            LAST_UPDATED: <time dateTime={now.lastUpdated}>{now.lastUpdated}</time>
          </>
        }
      />
      <dl className="mt-10 max-w-3xl divide-y divide-border-subtle border-2 border-border-strong">
        {now.entries.map((e) => (
          <div key={e.label} className="grid gap-2 p-5 sm:grid-cols-[10rem_1fr]">
            <dt className="text-xs font-bold tracking-widest text-accent">{e.label}</dt>
            <dd className="font-sans">{e.text}</dd>
          </div>
        ))}
      </dl>
    </Page>
  )
}
