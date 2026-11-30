import { skills } from '@data'
import { Reveal, SectionHeader } from '@/components/Section'
import { SkillsGrid, skillsLegend } from '@/components/cards/SkillsGrid'

export function SkillsMatrix() {
  if (!skills.length) return null
  return (
    <Reveal labelledBy="skills-h" className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
      <SectionHeader
        id="skills-h"
        block="MATRIX"
        n={5}
        name="SKILLS"
        desc="TECHNICAL CAPABILITY MATRIX"
        to="/about"
        meta={skillsLegend}
      />
      <SkillsGrid groups={skills} />
    </Reveal>
  )
}
