import { useEffect } from 'react'
import { eggs } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { unlock, useFound } from '@/lib/achievements'
import { cn } from '@/lib/utils'

/** Hidden /achievements: every easter egg, found or not. Progress lives in this browser only. */
export function Achievements() {
  const have = useFound()
  useEffect(() => unlock('trophy'), [])
  const total = eggs.achievements.length
  const pct = Math.round((have.length / total) * 100)

  return (
    <Page>
      <Seo title="/achievements" noindex />
      <PageHeader
        path="/achievements"
        title="Achievements"
        intro="Secrets hidden around this site. Progress is saved in this browser only."
        meta={`${have.length}/${total} found`}
      >
        <div
          role="progressbar"
          aria-label="Achievements found"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={have.length}
          className="mt-6 h-4 max-w-xl border-2 border-border-strong"
        >
          <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
        </div>
      </PageHeader>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {eggs.achievements.map((a) => {
          const ok = have.includes(a.id)
          return (
            <li
              key={a.id}
              className={cn(
                'border-2 p-4',
                ok ? 'border-border-strong shadow-hard' : 'border-dashed border-border-subtle text-muted',
              )}
            >
              <p className="font-mono text-xs font-bold tracking-widest">
                {ok ? <span className="text-accent">[✓] UNLOCKED</span> : '[ ] LOCKED'}
              </p>
              <p className="mt-2 text-lg font-bold">{ok ? a.label : '???'}</p>
              <p className="mt-1 text-sm text-muted">hint: {a.hint}</p>
            </li>
          )
        })}
      </ul>
    </Page>
  )
}
