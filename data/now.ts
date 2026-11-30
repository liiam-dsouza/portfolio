import type { z } from 'zod'
import type * as s from './schema'

// TODO(Liam): replace with what you're actually focused on, and bump lastUpdated.
export default {
  lastUpdated: '2026-11-30',
  entries: [
    { label: 'STUDYING', text: 'Final year of Software Engineering at QUT.' },
    { label: 'BUILDING', text: 'This site (v2), in the open.' },
    { label: 'TODO', text: '[SAMPLE] Add a real "now" entry in data/now.ts.' },
  ],
} satisfies z.input<typeof s.nowSchema>
