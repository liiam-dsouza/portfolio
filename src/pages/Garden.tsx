import { useState } from 'react'
import { Rss } from 'lucide-react'
import { garden } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { TagFilter, uniq } from '@/components/TagFilter'
import { GardenCard } from '@/components/cards/GardenCard'

export function Garden() {
  const [tag, setTag] = useState<string | null>(null)
  const [lang, setLang] = useState<string | null>(null)
  const shown = garden.filter((g) => (!tag || g.tags.includes(tag)) && (!lang || g.language === lang))
  return (
    <Page>
      <Seo title="Digital garden" description="Snippets, experiments and TILs from Liam D'Souza." />
      <PageHeader
        path="/garden"
        title="Digital garden"
        intro="Small things worth keeping: snippets, experiments and today-I-learneds."
        meta={
          <a href="/garden.xml" className="inline-flex items-center gap-1 hover:text-accent">
            <Rss className="size-3.5" aria-hidden /> RSS
          </a>
        }
      >
        <div className="mt-6 flex flex-col gap-3">
          <TagFilter
            label="lang"
            options={uniq(garden.map((g) => g.language))}
            value={lang}
            onChange={setLang}
          />
          <TagFilter
            label="tag"
            options={uniq(garden.flatMap((g) => g.tags))}
            value={tag}
            onChange={setTag}
          />
        </div>
      </PageHeader>
      <p className="sr-only" aria-live="polite">
        {shown.length} entries shown
      </p>
      {shown.length === 0 ? (
        <p className="mt-10 text-muted">// {garden.length ? 'nothing matches.' : 'nothing planted yet.'}</p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((g) => (
            <GardenCard key={g.slug} g={g} />
          ))}
        </ul>
      )}
    </Page>
  )
}
