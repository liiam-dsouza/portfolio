import { Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'

export function ComingSoon({ name }: { name: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Seo title={name.toUpperCase()} noindex />
      <p className="text-sm text-muted">liam@portfolio:~$ cd /{name}</p>
      <h1 className="caret mt-4 text-h1 font-bold uppercase">{name}</h1>
      <p className="mt-4 text-muted">// this page is under construction.</p>
      <Link to="/" className="mt-8 inline-block border-2 border-border-strong px-4 py-2 text-sm font-bold">
        [GO_HOME]
      </Link>
    </section>
  )
}
