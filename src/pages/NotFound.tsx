import { Seo } from '@/components/Seo'

export function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Seo title="404" noindex />
      <h1 className="text-h1 font-bold">404</h1>
    </section>
  )
}
