import type { z } from 'zod'
import type * as s from './schema'

// TODO(Liam): SAMPLE starter list inferred from the candidate projects in the brief.
// Replace with your real skills; `featured: true` renders as a blue chip.
// Every group is draft: true (hidden in production) until confirmed. Remove `draft` per group when real.
export default [
  {
    name: 'LANGUAGES',
    draft: true,
    skills: [
      { name: 'TypeScript', featured: true },
      { name: 'Python', featured: true },
      { name: 'JavaScript' },
      { name: 'C++' },
    ],
  },
  {
    name: 'WEB & APPS',
    draft: true,
    skills: [
      { name: 'React', featured: true },
      { name: 'Node.js' },
      { name: 'Tailwind CSS' },
      { name: 'REST APIs' },
    ],
  },
  {
    name: 'AUTOMATION & AI',
    draft: true,
    skills: [{ name: 'n8n', featured: true }, { name: 'LLM tooling' }, { name: 'Voice assistants' }],
  },
  {
    name: 'SYSTEMS & HARDWARE',
    draft: true,
    skills: [
      { name: 'Linux', featured: true },
      { name: 'Raspberry Pi' },
      { name: 'Homelab' },
      { name: 'Git' },
      { name: 'Docker' },
    ],
  },
] satisfies z.input<typeof s.skillGroupSchema>[]
