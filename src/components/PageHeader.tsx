import type { ReactNode } from 'react'
import { terminal } from '@data'

/** Top of every section page: `liam@portfolio:~$ cd /path`, big title, optional intro and meta. */
export function PageHeader({
  path,
  title,
  intro,
  meta,
  children,
}: {
  path: string
  title: string
  intro?: ReactNode
  meta?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="border-b-2 border-border-strong pb-8">
      <p className="text-sm text-muted">
        <span className="font-bold text-accent">{terminal.prompt.split(':')[0]}</span>:~$ cd {path}
      </p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="caret text-h1 font-bold uppercase">{title}</h1>
        {meta && <div className="text-xs font-bold tracking-widest text-muted uppercase">{meta}</div>}
      </div>
      {intro && <p className="mt-4 max-w-[68ch] text-muted">{intro}</p>}
      {children}
    </header>
  )
}

/** Standard page container. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">{children}</div>
}
