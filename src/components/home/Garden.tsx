import { garden } from '@data'
import { Reveal, SectionHeader } from '@/components/Section'
import { GardenCard } from '@/components/cards/GardenCard'

export function Garden() {
  const items = garden.slice(0, 6)
  if (!items.length) return null
  return (
    <Reveal labelledBy="garden-h" className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
      <SectionHeader
        id="garden-h"
        block="GARDEN"
        n={4}
        name="DIGITAL_GARDEN"
        desc="SNIPPETS, EXPERIMENTS & TILS"
        to="/garden"
        meta={`${garden.length} ENTRIES`}
      />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <GardenCard key={g.slug} g={g} />
        ))}
      </ul>
    </Reveal>
  )
}
