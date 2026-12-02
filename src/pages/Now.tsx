import { now } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { daysSince } from '@/lib/dates'
import { useHydrated } from '@/lib/useHydrated'

/** Past this, the page admits it might be out of date. */
const STALE_DAYS = 90

export function Now() {
  // Days are counted in the visitor's browser, so a static build never shows a frozen "today".
  const days = useHydrated() ? daysSince(now.lastUpdated) : null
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
            {days !== null && (
              <>
                {' '}
                // {days === 0 ? 'TODAY' : `${days}D AGO`}
                {days > STALE_DAYS && <span className="ml-2 border-2 border-border-strong px-1">STALE?</span>}
              </>
            )}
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
