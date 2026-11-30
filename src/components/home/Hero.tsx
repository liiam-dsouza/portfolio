import { about, site } from '@data'
import { LogoStacked } from '@/components/Logo'
import { SocialIcon } from '@/components/SocialIcon'
import { Badge } from '@/components/ui/badge'
import { CtaRow } from './CtaRow'
import avif from '@/assets/hero-placeholder.avif'
import webp from '@/assets/hero-placeholder.webp'
import png from '@/assets/hero-placeholder.png'

// Group socials that share a handle (LinkedIn + GitHub → /liiam-dsouza), like the brand composite.
const handles = [...new Set(site.socials.map((s) => s.handle))].map((handle) => ({
  handle,
  socials: site.socials.filter((s) => s.handle === handle),
}))

export function Hero() {
  const photo = about.photo
  return (
    <section aria-labelledby="hero-name" className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
        <div>
          {site.status.enabled && (
            <Badge variant="accent" className="mb-8">
              <span aria-hidden className="size-1.5 bg-accent" /> {site.status.label}
            </Badge>
          )}
          <h1 id="hero-name" className="text-accent">
            <LogoStacked className="h-auto w-full max-w-[34rem]" />
          </h1>
          <p className="caret mt-6 text-lg sm:text-xl">{site.tagline}</p>

          <ul className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-bold">
            {handles.map(({ handle, socials }) => (
              <li key={handle} className="flex items-center gap-2">
                {socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="me noopener"
                    aria-label={`${s.id} ${handle}`}
                    className="text-accent hover:text-ink"
                  >
                    <SocialIcon id={s.id} className="size-6" />
                  </a>
                ))}
                <span>{handle}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <CtaRow />
          </div>
        </div>

        {photo && (
          <figure className="relative mx-auto w-fit lg:mr-0">
            {/* TODO(Liam): replace placeholder (crop of the brand composite) with the transparent B&W cutout. */}
            <picture>
              <source srcSet={avif} type="image/avif" />
              <source srcSet={webp} type="image/webp" />
              <img
                src={png}
                alt={photo.alt}
                width={660}
                height={1030}
                fetchPriority="high"
                decoding="async"
                className="block h-auto max-h-[26rem] w-auto max-w-full sm:max-h-[32rem] lg:max-h-[38rem] dark:border-2 dark:border-border-strong"
              />
            </picture>
            {photo.placeholder && import.meta.env.DEV && (
              <figcaption className="absolute top-2 left-2">
                <Badge variant="sample">PHOTO_PLACEHOLDER // TODO(LIAM)</Badge>
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  )
}
