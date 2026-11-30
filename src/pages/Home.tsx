import { Seo, personLd } from '@/components/Seo'
import { Hero } from '@/components/home/Hero'
import { TerminalStrip } from '@/components/home/TerminalStrip'
import { SelectedProjects } from '@/components/home/SelectedProjects'
import { RecentWriting } from '@/components/home/RecentWriting'
import { Speaking } from '@/components/home/Speaking'
import { Resources } from '@/components/home/Resources'
import { Community } from '@/components/home/Community'
import { Garden } from '@/components/home/Garden'
import { SkillsMatrix } from '@/components/home/SkillsMatrix'
import { NowAndCta } from '@/components/home/NowAndCta'
import { posts, talks, workshops } from '@data'

/** Home dashboard (§5.1). Every module hides itself when its data is empty. */
export function Home() {
  const hasColumns = posts.length + talks.length + workshops.length > 0
  return (
    <>
      <Seo type="profile" jsonLd={personLd} />
      <Hero />
      <TerminalStrip />
      <SelectedProjects />
      {hasColumns && (
        <section
          aria-label="Writing, speaking and resources"
          className="mx-auto mt-24 max-w-6xl px-4 sm:px-6"
        >
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            <RecentWriting />
            <Speaking />
            <Resources />
          </div>
        </section>
      )}
      <Community />
      <Garden />
      <SkillsMatrix />
      <NowAndCta />
    </>
  )
}
