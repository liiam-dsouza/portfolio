import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { featuredProjects } from '@data'
import { Callout, Reveal, SampleBadge, SectionHeader } from '@/components/Section'

export function SelectedProjects() {
  const items = featuredProjects(3)
  if (!items.length) return null
  const year = items
    .map((p) => p.date.slice(0, 4))
    .sort()
    .at(-1)
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <Reveal labelledBy="projects-h" className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
      <SectionHeader
        id="projects-h"
        n={1}
        name="SELECTED_PROJECTS"
        desc={year}
        to="/projects"
        meta={`01 — ${pad(items.length)}`}
      />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <li key={p.slug} className="lift flex flex-col border-2 border-border-strong bg-bg p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-bold tracking-tight uppercase">{p.title}</h3>
              <span className="text-sm font-bold text-muted">{pad(i + 1)}</span>
            </div>
            <SampleBadge draft={p.draft} />
            <p className="mt-2 font-bold text-muted">{p.summary}</p>
            {p.description && <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>}
            {p.coreMetric && (
              <Callout className="mt-5">
                <span className="sr-only">{p.coreMetric.label}: </span>
                {p.coreMetric.value}
              </Callout>
            )}
            <p className="mt-auto pt-6 text-xs font-bold tracking-wider text-muted uppercase">
              {p.tech.join(' / ')}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4 text-sm font-bold">
              <Link
                to={`/projects/${p.slug}`}
                className="inline-flex items-center gap-1 border-b-2 border-accent pb-0.5 hover:text-accent"
              >
                VIEW_SPEC & RFC <ArrowRight className="size-4 text-accent" aria-hidden />
                <span className="sr-only">: {p.title}</span>
              </Link>
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-0.5 text-xs text-muted hover:text-accent"
                >
                  SRC <ArrowUpRight className="size-3.5" aria-hidden />
                  <span className="sr-only">: source code for {p.title}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
