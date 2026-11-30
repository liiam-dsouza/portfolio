import { featuredProjects } from '@data'
import { Reveal, SectionHeader } from '@/components/Section'
import { ProjectCard, pad } from '@/components/cards/ProjectCard'

export function SelectedProjects() {
  const items = featuredProjects(3)
  if (!items.length) return null
  const year = items
    .map((p) => p.date.slice(0, 4))
    .sort()
    .at(-1)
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
          <ProjectCard key={p.slug} p={p} n={i + 1} />
        ))}
      </ul>
    </Reveal>
  )
}
