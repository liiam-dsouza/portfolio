import type { z } from 'zod'
import type * as s from './schema'

export default {
  // TODO(Liam): replace with your own bio. These lines restate only facts from the brief.
  bio: [
    "I'm a final-year Software Engineering student at QUT in Brisbane, graduating in 2027.",
    'Outside of class I lead and build tech communities, with a focus on helping students and emerging professionals into the industry.',
  ],
  photo: {
    // TODO(Liam): supply the transparent B&W cutout. This is a crop of the brand composite.
    src: 'placeholder',
    alt: "Black-and-white photo of Liam D'Souza in a suit",
    placeholder: true,
  },
  // TODO(Liam): replace the SAMPLE entries (draft: true = dev/preview only) with real ones and drop `draft`.
  // kind: work | wil | community | education | award | other. end: null = current.
  timeline: [
    {
      start: '2026-07-01',
      end: null,
      title: '[SAMPLE] Work Integrated Learning placement',
      org: 'Example Company',
      kind: 'wil',
      summary: 'SAMPLE: one sentence on what you built and what you learned.',
      draft: true,
    },
    {
      start: '2025-03-01',
      end: '2025-11-30',
      title: '[SAMPLE] Software engineering intern',
      org: 'Example Org',
      kind: 'work',
      summary: 'SAMPLE: a role with an end date, to show the range format.',
      url: 'https://example.com',
      draft: true,
    },
    {
      start: '2024-08-01',
      title: '[SAMPLE] Hackathon win',
      org: 'Example Hackathon',
      kind: 'award',
      draft: true,
    },
  ],
  education: [
    {
      institution: 'Queensland University of Technology',
      qualification: '[SAMPLE] Bachelor of Engineering (Software)',
      start: '2023-02-01',
      end: '2027-12-01',
      notes: 'SAMPLE: confirm the degree title and dates, then remove draft.',
      draft: true,
    },
  ],
  highlights: [
    { text: '[SAMPLE] A one-line highlight, e.g. an award or a number you are proud of.', draft: true },
  ],
} satisfies z.input<typeof s.aboutSchema>
