import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { neighbours, projects, type Project } from '@data'
import { Seo } from '@/components/Seo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SampleBadge } from '@/components/Section'
import { ShareButton } from '@/components/ShareButton'
import { SocialIcon } from '@/components/SocialIcon'
import { mdxComponents } from '@/components/mdx'
import { pad } from '@/components/cards/ProjectCard'

type Props = { project: Project; Body: ComponentType<{ components?: Record<string, unknown> }> }

/** Spec-sheet writeup (§5.2, 03-inspo). */
export function ProjectPage({ project: p, Body }: Props) {
  const { prev, next } = neighbours(projects, p.slug)
  const n = projects.indexOf(p) + 1
  return (
    <article>
      <Seo title={p.title} description={p.summary} type="article" />
      <div className="border-b-2 border-border-strong bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Button asChild variant="secondary" size="sm">
            <Link to="/projects">
              <ArrowLeft /> [BACK_TO_INDEX]
            </Link>
          </Button>
          <div className="flex items-center gap-3 text-xs font-bold">
            {p.specNo && (
              <span className="hidden items-center gap-2 sm:inline-flex">
                <span className="text-muted">SPEC_NO:</span>
                <span className="border-2 border-border-strong px-2 py-1">{p.specNo}</span>
              </span>
            )}
            <ShareButton title={p.title} />
          </div>
        </div>
      </div>

      <header className="border-b-2 border-border-strong">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <Badge>{pad(n)} // PROJECT SPEC</Badge>
              {p.status && <Badge variant="accent">{p.status}</Badge>}
              <SampleBadge draft={p.draft} />
            </div>
            {p.repo && (
              <Button asChild variant="outline" size="sm">
                <a href={p.repo} target="_blank" rel="noopener">
                  {/* GitHub mark for GitHub repos, a generic arrow for GitLab/Codeberg/etc. */}
                  {new URL(p.repo).hostname.endsWith('github.com') && (
                    <SocialIcon id="github" className="size-4" />
                  )}
                  OPEN_REPOSITORY <ArrowUpRight className="text-accent" aria-hidden />
                </a>
              </Button>
            )}
          </div>
          <h1 className="mt-5 text-h1 font-bold">{p.title}</h1>
          <p className="mt-3 text-lg font-bold text-muted">{p.summary}</p>
          <div className="mt-6 flex flex-col gap-3 border-l-3 border-accent bg-surface px-4 py-3 text-xs font-bold uppercase md:flex-row md:items-center md:justify-between">
            {p.coreMetric ? (
              <p>
                <span className="text-muted">{p.coreMetric.label}:</span> {p.coreMetric.value}
              </p>
            ) : (
              <span />
            )}
            <p className="text-muted">
              TECH: <span className="text-ink">{p.tech.join(' · ')}</span>
            </p>
          </div>
          {(p.role || p.team || p.demo) && (
            <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-xs">
              {p.role && (
                <div className="flex gap-2">
                  <dt className="font-bold text-muted">ROLE:</dt>
                  <dd>{p.role}</dd>
                </div>
              )}
              {p.team && (
                <div className="flex gap-2">
                  <dt className="font-bold text-muted">TEAM:</dt>
                  <dd>{p.team}</dd>
                </div>
              )}
              {p.demo && (
                <div className="flex gap-2">
                  <dt className="font-bold text-muted">DEMO:</dt>
                  <dd>
                    <a href={p.demo} target="_blank" rel="noopener" className="text-accent underline">
                      {new URL(p.demo).host}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="prose mx-auto max-w-3xl">
          <Body components={mdxComponents} />
        </div>

        <nav
          aria-label="More projects"
          className="mx-auto mt-16 max-w-3xl border-t-2 border-border-strong pt-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link to={`/projects/${prev.slug}`} className="lift border-2 border-border-strong p-4 text-sm">
                <span className="text-xs font-bold text-muted">&lt; PREVIOUS PROJECT SPEC</span>
                <span className="mt-1 block font-bold">
                  {prev.title} // {prev.summary}
                </span>
              </Link>
            ) : (
              <div className="border-2 border-dashed border-border-subtle p-4 text-xs font-bold text-muted">
                FIRST PROJECT SPECIFICATION
              </div>
            )}
            {next ? (
              <Link
                to={`/projects/${next.slug}`}
                className="lift border-2 border-border-strong p-4 text-right text-sm"
              >
                <span className="text-xs font-bold text-muted">NEXT PROJECT SPEC &gt;</span>
                <span className="mt-1 block font-bold">
                  {next.title} // {next.summary}
                </span>
              </Link>
            ) : (
              <div className="border-2 border-dashed border-border-subtle p-4 text-right text-xs font-bold text-muted">
                LAST PROJECT SPECIFICATION
              </div>
            )}
          </div>
          <p className="mt-10 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border-b-2 border-ink pb-0.5 text-sm font-bold hover:text-accent"
            >
              <ArrowLeft className="size-4" aria-hidden /> RETURN TO PORTFOLIO INDEX
            </Link>
          </p>
        </nav>
      </div>
    </article>
  )
}
