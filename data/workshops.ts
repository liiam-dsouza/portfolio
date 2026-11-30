import type { z } from 'zod'
import type * as s from './schema'

// SAMPLE entries (draft: true). Resource files live in public/resources/.
// TODO(Liam): replace with real workshops and add their files.
export default [
  {
    slug: 'sample-intro-workshop',
    title: '[SAMPLE] Example hands-on workshop',
    summary: 'Placeholder description of a workshop with a guide, starter code and slides.',
    audience: 'Students',
    duration: '2h',
    level: 'beginner',
    topics: ['sample'],
    resources: [
      { label: 'SAMPLE-WORKSHOP-GUIDE.PDF', path: '/resources/sample-workshop-guide.pdf', type: 'pdf' },
      { label: 'SAMPLE-STARTER-CODE.ZIP', path: '/resources/sample-starter-code.zip', type: 'zip' },
      { label: 'SAMPLE-SLIDES.PDF', path: '/resources/sample-slides.pdf', type: 'pdf' },
    ],
    featured: true,
    draft: true,
  },
] satisfies z.input<typeof s.workshopSchema>[]
