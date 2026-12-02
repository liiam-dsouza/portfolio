import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { site, terminal } from '@data'
import { Logo } from '@/components/Logo'
import { SocialIcon } from '@/components/SocialIcon'
import { unlock } from '@/lib/achievements'
import { uptime } from '@/lib/dates'
import { useHydrated } from '@/lib/useHydrated'
import { CopyButton } from './CopyButton'
import { ThemeTextToggle } from './ThemeToggle'
import { EffectsToggle } from './EffectsToggle'

const fingerprint = site.pgp.fingerprint?.replace(/\s/g, '').toUpperCase()

/** Ticks client-side only, so the prerendered HTML never disagrees with hydration. */
function Uptime() {
  const hydrated = useHydrated()
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return hydrated ? <> // UP {uptime(site.uptimeSince, now)}</> : null
}

/** `$ fortune` line; click for another. The first pick is random only after hydration. */
function Fortune() {
  const { fortunes } = terminal
  const hydrated = useHydrated()
  const [pick, setI] = useState(() => Math.floor(Math.random() * fortunes.length))
  const i = hydrated ? pick : 0 // prerendered HTML always shows the first one
  if (!fortunes.length) return null
  return (
    <button
      type="button"
      onClick={() => {
        setI((i + 1 + Math.floor(Math.random() * (fortunes.length - 1))) % fortunes.length)
        unlock('fortune')
      }}
      title="Another fortune"
      className="text-left normal-case hover:text-accent"
    >
      <span className="font-bold text-accent">$ fortune</span> {fortunes[i]}
    </button>
  )
}

/** Site paths use the router; files (/rss.xml) and other sites are plain links. */
function FooterLink({ label, href }: { label: string; href: string }) {
  const cls = 'hover:text-accent'
  if (/^https?:/.test(href))
    return (
      <a href={href} target="_blank" rel="me noopener" className={cls}>
        {label}
      </a>
    )
  if (/\.\w+$/.test(href))
    return (
      <a href={href} className={cls}>
        {label}
      </a>
    )
  return (
    <Link to={href} className={cls}>
      {label}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-border-strong">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <Link to="/" aria-label="Liam D'Souza, home" className="inline-block text-accent">
            <Logo className="h-8 w-auto" title="" aria-hidden />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted">{site.tagline}</p>
          <ul className="mt-6 space-y-2 text-[11px] font-bold tracking-wider uppercase">
            <li>
              <CopyButton value={site.email} what="Email address">
                SSH: <span className="normal-case">{site.email}</span>
              </CopyButton>
            </li>
            {fingerprint ? (
              <li>
                <CopyButton value={fingerprint} what="PGP fingerprint">
                  PGP: 0x{fingerprint.slice(-8)}…
                </CopyButton>
              </li>
            ) : (
              import.meta.env.DEV && (
                <li className="text-muted normal-case">PGP: (add key in data/site.ts)</li>
              )
            )}
          </ul>
          <ul className="mt-6 flex gap-4">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="me noopener"
                  aria-label={`${s.id} ${s.handle}`}
                  className="text-muted hover:text-accent"
                >
                  <SocialIcon id={s.id} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Site map" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {site.footer.map((col) => (
            <div key={col.heading}>
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-muted">{col.heading}</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <FooterLink {...l} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-border-subtle">
        <p className="mx-auto max-w-6xl px-4 py-4 text-[11px] text-muted sm:px-6">
          <Fortune />
        </p>
      </div>

      <div className="border-t border-border-subtle text-[11px] font-bold tracking-wider text-muted uppercase">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>
            © {__BUILD_YEAR__} {site.name.toUpperCase()} // NO TRACKERS
            <Uptime />
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <ThemeTextToggle />
            </li>
            <li>
              <EffectsToggle />
            </li>
            {fingerprint && (
              <li>
                <a href={site.pgp.publicKeyPath} download className="hover:text-accent">
                  PGP.ASC (DOWNLOAD KEY)
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  )
}
