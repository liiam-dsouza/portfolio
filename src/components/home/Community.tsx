import { community } from '@data'
import { Reveal, SectionHeader } from '@/components/Section'
import { CommunityGrid } from '@/components/cards/CommunityGrid'

export function Community() {
  if (!community.length) return null
  return (
    <Reveal labelledBy="community-h" className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
      <SectionHeader
        id="community-h"
        block="ORG"
        n={3}
        name="COMMUNITY"
        desc="LEADERSHIP & ROLES"
        to="/community"
      />
      <CommunityGrid roles={community} />
    </Reveal>
  )
}
