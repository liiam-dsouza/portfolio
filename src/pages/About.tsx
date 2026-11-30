import { Link } from 'react-router-dom'
import { about, community, skills } from '@data'
import { Seo, personLd } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { SampleBadge, SectionHeader, dotDate } from '@/components/Section'
import { Photo } from '@/components/cards/Photo'
import { CommunityGrid } from '@/components/cards/CommunityGrid'
import { SkillsGrid, skillsLegend } from '@/components/cards/SkillsGrid'
import { CvButton } from '@/components/CvButton'

// end: null = ongoing (NOW); end omitted = a one-off (just the year)
const year = (iso?: string | null) => (iso ? iso.slice(0, 4) : 'NOW')

export function About() {
  // Number only the sections that render
  let n = 0
  return (
    <Page>
      <Seo title="About" type="profile" jsonLd={personLd} />
      <PageHeader path="/about" title="About" />

      <section className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]" aria-label="Bio">
        <div>
          <div className="prose">
            {about.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {about.highlights.length > 0 && (
            <ul className="mt-8 space-y-2 text-sm">
              {about.highlights.map((h) => (
                <li key={h.text} className="border-l-3 border-accent bg-surface-accent px-3 py-2 font-bold">
                  {h.text} <SampleBadge draft={h.draft} />
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8">
            <CvButton variant="outline" />
          </div>
        </div>
        <Photo className="h-[24rem] sm:h-[30rem]" />
      </section>

      {about.timeline.length > 0 && (
        <section aria-labelledby="timeline-h" className="mt-20">
          <SectionHeader id="timeline-h" block="LOG" n={++n} name="EXPERIENCE" desc="git log --oneline" />
          <ol className="border-l-2 border-border-strong">
            {about.timeline.map((t) => (
              <li key={t.title + t.start} className="relative py-4 pl-6">
                <span aria-hidden className="absolute top-6 -left-[5px] size-2 bg-accent" />
                <p className="text-xs font-bold text-muted">
                  {year(t.start)}
                  {t.end !== undefined && ` — ${year(t.end)}`} // {t.kind.toUpperCase()}
                </p>
                <h3 className="mt-1 font-bold">
                  {t.url ? (
                    <a href={t.url} target="_blank" rel="noopener" className="hover:text-accent">
                      {t.title}
                    </a>
                  ) : (
                    t.title
                  )}{' '}
                  <span className="text-muted">@ {t.org}</span>
                </h3>
                <SampleBadge draft={t.draft} />
                {t.summary && <p className="mt-1 max-w-[68ch] font-sans text-muted">{t.summary}</p>}
              </li>
            ))}
          </ol>
        </section>
      )}

      {about.education.length > 0 && (
        <section aria-labelledby="edu-h" className="mt-20">
          <SectionHeader id="edu-h" block="EDU" n={++n} name="EDUCATION" />
          <ul className="grid gap-4 md:grid-cols-2">
            {about.education.map((e) => (
              <li key={e.institution + e.qualification} className="border-2 border-border-strong p-5">
                <p className="text-xs font-bold text-muted">
                  {dotDate(e.start)} — {e.end ? dotDate(e.end) : 'NOW'}
                </p>
                <h3 className="mt-2 font-bold">{e.qualification}</h3>
                <SampleBadge draft={e.draft} />
                <p className="text-sm text-muted">{e.institution}</p>
                {e.notes && <p className="mt-2 text-sm">{e.notes}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {community.length > 0 && (
        <section aria-labelledby="about-community-h" className="mt-20">
          <SectionHeader
            id="about-community-h"
            block="ORG"
            n={++n}
            name="COMMUNITY"
            desc="LEADERSHIP & ROLES"
            meta={<Link to="/community">MORE →</Link>}
          />
          <CommunityGrid roles={community} />
        </section>
      )}

      {skills.length > 0 && (
        <section aria-labelledby="about-skills-h" className="mt-20">
          <SectionHeader id="about-skills-h" block="MATRIX" n={n + 1} name="SKILLS" meta={skillsLegend} />
          <SkillsGrid groups={skills} />
        </section>
      )}
    </Page>
  )
}
