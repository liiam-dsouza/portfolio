import { about } from '@data'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import avif from '@/assets/hero-placeholder.avif'
import webp from '@/assets/hero-placeholder.webp'
import png from '@/assets/hero-placeholder.png'

/** Liam's photo. TODO(Liam): replace the placeholder (crop of the brand composite) with the B&W cutout. */
export function Photo({ className, priority }: { className?: string; priority?: boolean }) {
  const photo = about.photo
  if (!photo) return null
  return (
    <figure className="relative mx-auto w-fit lg:mr-0">
      <picture>
        <source srcSet={avif} type="image/avif" />
        <source srcSet={webp} type="image/webp" />
        <img
          src={png}
          alt={photo.alt}
          width={660}
          height={1030}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? undefined : 'lazy'}
          decoding="async"
          className={cn('block h-auto w-auto max-w-full dark:border-2 dark:border-border-strong', className)}
        />
      </picture>
      {photo.placeholder && import.meta.env.DEV && (
        <figcaption className="absolute top-2 left-2">
          <Badge variant="sample">PHOTO_PLACEHOLDER // TODO(LIAM)</Badge>
        </figcaption>
      )}
    </figure>
  )
}
