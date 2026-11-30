import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { unlock } from '@/lib/achievements'
import { eggs, terminal } from '@data'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/button'
import { knownPaths } from '@/routes-list'
import { suggest } from '@/lib/fuzzy'
import { useHydrated } from '@/lib/useHydrated'

export function NotFound() {
  const { pathname } = useLocation()
  // Prerendered once as /404 (served for every missing path); the real path fills in after hydration.
  const path = useHydrated() ? pathname : '/404'
  const matches = suggest(path, knownPaths)
  const [user, dir] = terminal.prompt.split(':')
  useEffect(() => unlock('404'), [])

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Seo title="404" noindex />
      <p className="text-xs font-bold tracking-wider text-muted uppercase">[ERROR] 404 // NOT_FOUND</p>
      <h1 className="mt-3 text-h1 font-bold">{eggs.notFound.heading}</h1>

      <div className="mt-8 border-2 border-border-strong p-5 font-mono text-sm shadow-hard sm:p-6">
        <p className="wrap-break-word">
          <span className="font-bold text-accent">{user}</span>:{dir} cd {path}
        </p>
        <p className="wrap-break-word">
          bash: {path}: {eggs.notFound.heading}
        </p>
        {matches.length > 0 && (
          <>
            <p className="mt-4 text-muted"># {eggs.notFound.hint}</p>
            <ul>
              {matches.map((m) => (
                <li key={m}>
                  <Link to={m} className="font-bold text-accent underline-offset-4 hover:underline">
                    {'  → '}
                    {m}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="caret mt-4">
          <span className="font-bold text-accent">{user}</span>:{dir}
        </p>
      </div>

      <Button asChild variant="default" className="mt-10">
        <Link to="/">[GO_HOME]</Link>
      </Button>
    </section>
  )
}
