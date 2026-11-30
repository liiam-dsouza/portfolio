import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { now, site } from '@data'
import { Reveal } from '@/components/Section'
import { CtaRow } from './CtaRow'

/** NOW mini-card (§5.1.8) beside the closing CTA block (§5.1.9). */
export function NowAndCta() {
  return (
    <Reveal labelledBy="cta-h" className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        {now.entries.length > 0 && (
          <aside aria-labelledby="now-h" className="border-2 border-border-strong bg-surface p-5">
            <div className="flex items-baseline justify-between gap-4 border-b border-border-subtle pb-3">
              <h2 id="now-h" className="text-sm font-bold tracking-widest">
                <Link to="/now" className="hover:text-accent">
                  ~/NOW
                </Link>
              </h2>
              <p className="text-xs text-muted">
                updated <time dateTime={now.lastUpdated}>{now.lastUpdated}</time>
              </p>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              {now.entries.map((e) => (
                <div key={e.label}>
                  <dt className="text-xs font-bold tracking-wider text-accent">{e.label}</dt>
                  <dd className="mt-0.5">{e.text}</dd>
                </div>
              ))}
            </dl>
            <Link
              to="/now"
              className="mt-5 inline-flex items-center gap-1 text-xs font-bold hover:text-accent"
            >
              CAT NOW.MD <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </aside>
        )}
        <div className="flex flex-col justify-center border-2 border-border-strong p-6 sm:p-10 lg:col-start-2">
          <h2 id="cta-h" className="text-h2 font-bold">
            {site.cta.heading}
          </h2>
          <p className="mt-4 max-w-[60ch] text-muted">{site.cta.body}</p>
          <div className="mt-8">
            <CtaRow />
          </div>
        </div>
      </div>
    </Reveal>
  )
}
