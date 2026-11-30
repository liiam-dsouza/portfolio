import { Mail } from 'lucide-react'
import { site } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/layout/CopyButton'
import { CvButton } from '@/components/CvButton'
import { SocialIcon } from '@/components/SocialIcon'

const fingerprint = site.pgp.fingerprint?.replace(/\s/g, '').toUpperCase()
const grouped = fingerprint?.match(/.{1,4}/g)?.join(' ')

export function Contact() {
  return (
    <Page>
      <Seo title="Contact" description={`Get in touch with ${site.name}.`} />
      <PageHeader path="/contact" title="Contact" intro={site.cta.body} />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="email-h" className="border-2 border-border-strong p-6">
          <h2 id="email-h" className="text-xs font-bold tracking-widest text-muted">
            EMAIL
          </h2>
          <p className="mt-3 text-xl font-bold break-all sm:text-2xl">
            <CopyButton value={site.email} what="Email address">
              {site.email}
            </CopyButton>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <Button asChild>
              <a href={`mailto:${site.email}`}>
                <Mail /> COMPOSE_EMAIL
              </a>
            </Button>
            <CvButton />
          </div>
        </section>

        <section aria-labelledby="elsewhere-h" className="border-2 border-border-strong p-6">
          <h2 id="elsewhere-h" className="text-xs font-bold tracking-widest text-muted">
            ELSEWHERE
          </h2>
          <ul className="mt-3 divide-y divide-border-subtle">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="me noopener"
                  className="flex items-center gap-3 py-3 font-bold hover:text-accent"
                >
                  <SocialIcon id={s.id} className="size-5 text-accent" />
                  <span className="w-28 text-xs text-muted uppercase">{s.id}</span>
                  {s.handle}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {(fingerprint || import.meta.env.DEV) && (
          <section aria-labelledby="pgp-h" className="border-2 border-border-strong p-6 lg:col-span-2">
            <h2 id="pgp-h" className="text-xs font-bold tracking-widest text-muted">
              PGP
            </h2>
            {fingerprint ? (
              <>
                <p className="mt-3 font-bold break-all">
                  <CopyButton value={fingerprint} what="PGP fingerprint">
                    {grouped}
                  </CopyButton>
                </p>
                <a
                  href={site.pgp.publicKeyPath}
                  download
                  className="mt-4 inline-block text-sm font-bold text-accent underline"
                >
                  DOWNLOAD PUBLIC KEY (PGP.ASC)
                </a>
              </>
            ) : (
              <p className="mt-3 text-sm text-muted">
                TODO(Liam): add your fingerprint in data/site.ts and the key at public/pgp.asc.
              </p>
            )}
          </section>
        )}
      </div>
    </Page>
  )
}
