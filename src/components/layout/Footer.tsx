import { Link } from 'react-router-dom'
import { site } from '@data'
import { CopyButton } from './CopyButton'
import { ThemeTextToggle } from './ThemeToggle'
import { EffectsToggle } from './EffectsToggle'

const fingerprint = site.pgp.fingerprint?.replace(/\s/g, '').toUpperCase()
const github = site.socials.find((s) => s.id === 'github')

const Sep = () => (
  <li aria-hidden className="text-border-subtle">
    |
  </li>
)

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-border-strong text-[11px] font-bold tracking-wider uppercase">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between">
        <p className="text-muted">
          © {__BUILD_YEAR__} {site.name.toUpperCase()} // NO TRACKERS
        </p>
        <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <li>
            <CopyButton value={site.email} what="Email address">
              SSH: <span className="normal-case">{site.email}</span>
            </CopyButton>
          </li>
          {fingerprint ? (
            <>
              <Sep />
              <li>
                <CopyButton value={fingerprint} what="PGP fingerprint">
                  PGP: 0x{fingerprint.slice(-8)}…
                </CopyButton>
              </li>
            </>
          ) : (
            import.meta.env.DEV && (
              <>
                <Sep />
                <li className="text-muted normal-case">PGP: (add key in data/site.ts)</li>
              </>
            )
          )}
          {github && (
            <>
              <Sep />
              <li>
                <a href={github.url} rel="me noopener" target="_blank" className="hover:text-accent">
                  GITHUB
                </a>
              </li>
            </>
          )}
        </ul>
      </div>
      <div className="border-t border-border-subtle">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-4 text-muted sm:px-6">
          <li>
            <ThemeTextToggle />
          </li>
          <li>
            <EffectsToggle />
          </li>
          <li>
            <Link to="/colophon" className="hover:text-accent">
              COLOPHON
            </Link>
          </li>
          {fingerprint && (
            <li>
              <a href={site.pgp.publicKeyPath} download className="hover:text-accent">
                PGP.ASC (DOWNLOAD KEY)
              </a>
            </li>
          )}
          <li>
            <a href="/rss.xml" className="hover:text-accent">
              RSS
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
