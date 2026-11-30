import { useState } from 'react'
import { projects } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { TagFilter, uniq } from '@/components/TagFilter'
import { ProjectCard, pad } from '@/components/cards/ProjectCard'

export function Projects() {
  const [tag, setTag] = useState<string | null>(null)
  const shown = tag ? projects.filter((p) => p.tags.includes(tag)) : projects
  return (
    <Page>
      <Seo title="Projects" description="Projects and spec-sheet writeups by Liam D'Souza." />
      <PageHeader
        path="/projects"
        title="Projects"
        intro="Things I've built, each with a spec-sheet writeup: what it does, how it's put together, and why."
        meta={projects.length ? `01 — ${pad(projects.length)}` : undefined}
      >
        <div className="mt-6">
          <TagFilter
            label="tag"
            options={uniq(projects.flatMap((p) => p.tags))}
            value={tag}
            onChange={setTag}
          />
        </div>
      </PageHeader>
      {projects.length === 0 ? (
        <p className="mt-10 text-muted">// no projects published yet.</p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {shown.map((p) => (
            <ProjectCard key={p.slug} p={p} n={projects.indexOf(p) + 1} />
          ))}
        </ul>
      )}
    </Page>
  )
}
