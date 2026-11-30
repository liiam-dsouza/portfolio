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
  // TODO(Liam): add timeline entries (incl. your Work Integrated Learning placement) with real dates.
  timeline: [],
  // TODO(Liam): confirm degree title and start date.
  education: [],
  highlights: [],
} satisfies z.input<typeof s.aboutSchema>
