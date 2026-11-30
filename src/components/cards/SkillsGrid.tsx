import type { SkillGroup } from '@data'
import { SampleBadge } from '@/components/Section'
import { cn } from '@/lib/utils'

export function SkillsGrid({ groups }: { groups: SkillGroup[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((g) => (
        <li key={g.name} className="border-2 border-border-strong p-5">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <h3 className="text-sm font-bold tracking-widest uppercase">{g.name}</h3>
            <span aria-hidden className="size-2 bg-accent" />
          </div>
          <SampleBadge draft={g.draft} />
          <ul className="mt-4 flex flex-wrap gap-2">
            {g.skills.map((s) => (
              <li
                key={s.name}
                className={cn(
                  'border px-2.5 py-1 text-xs font-bold uppercase',
                  s.featured ? 'border-accent bg-surface-accent text-accent' : 'border-border-subtle',
                )}
              >
                {s.name}
                {s.featured && <span className="sr-only"> (core skill)</span>}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

export const skillsLegend = (
  <span className="inline-flex items-center gap-2">
    <span aria-hidden className="size-2.5 border border-accent bg-surface-accent" /> = CORE
  </span>
)
