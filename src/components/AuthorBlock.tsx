import { Link } from 'react-router-dom'
import { about, site } from '@data'
import { Logo } from '@/components/Logo'
import avif from '@/assets/hero-placeholder.avif'
import webp from '@/assets/hero-placeholder.webp'
import png from '@/assets/hero-placeholder.png'

/** Sign-off at the end of a post: head crop of the home-page photo + handwritten "Liam". */
export function AuthorBlock() {
  return (
    <section
      aria-labelledby="author-h"
      className="mt-16 flex max-w-3xl items-center gap-5 border-2 border-border-strong p-5 shadow-hard"
    >
      {about.photo && (
        <picture className="relative size-20 shrink-0 overflow-hidden border-2 border-border-strong bg-white sm:size-24">
          <source srcSet={avif} type="image/avif" />
          <source srcSet={webp} type="image/webp" />
          {/* Zooms the 660×1030 full-body photo to its head (x 200–520, y 0–320). */}
          <img
            src={png}
            alt=""
            width={660}
            height={1030}
            loading="lazy"
            decoding="async"
            className="absolute top-0 left-[-62.5%] w-[206.25%] max-w-none"
          />
        </picture>
      )}
      <div className="min-w-0">
        <h2 id="author-h" className="text-xs font-bold tracking-widest text-muted">
          WRITTEN_BY
        </h2>
        {/* "Liam" is x≈28–600 of the 1728-wide logo; the cropped viewBox hides "D'Souza" */}
        <Logo viewBox="0 0 620 368" width="620" title={site.name} className="mt-1 h-10 w-auto" />
        <p className="mt-1 font-sans text-sm text-muted">{site.tagline}</p>
        <Link to="/about" className="mt-2 inline-block text-xs font-bold hover:text-accent">
          MORE_ABOUT_ME &gt;
        </Link>
      </div>
    </section>
  )
}
