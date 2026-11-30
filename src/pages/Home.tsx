import { site } from '@data'
import { Seo } from '@/components/Seo'

export function Home() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Seo />
      <h1 className="text-display font-bold text-accent">{site.name}</h1>
      <p className="mt-4">{site.tagline}</p>
    </section>
  )
}
