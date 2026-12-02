import type { z } from 'zod'
import type * as s from './schema'

export default {
  // TODO(Liam): replace with your own bio. These lines restate only facts from the brief.
  bio: [
    "I'm Liam D'Souza, a final-year Software Engineering student at QUT in Brisbane, graduating in 2027. I like building things that work end to end, from cloud backends and web dashboards to embedded hardware, and I'm happiest when a project mixes software with something physical. Lately that's been working towards getting my Level 1 high power rocketry certification.",
    "Outside the classroom I spend a lot of time on community. I'm Vice Chair of the ACS Queensland Emerging Professionals Committee, co-founder of the QUT AI & ML Society, a QUT Student Ambassador, and Chairman of the Executive Board for Tech Industry Night. Running events and teams has taught me as much about shipping software as any unit has.",
    'I believe in educating and inspiring with the power of technology, which is why I run workshops, speak, and write up what I build.',
  ],
  photo: {
    // TODO(Liam): supply the transparent B&W cutout. This is a crop of the brand composite.
    src: 'placeholder',
    alt: "Black-and-white photo of Liam D'Souza in a suit",
  },
  // kind: work | wil | community | education | award | other. end: null = current.
  timeline: [
    {
      start: '2026-07-01',
      end: null,
      title: 'Flight Dynamics Lead',
      org: 'QUT Aerospace Society',
      kind: 'community',
      summary: 'Led the development of bespoke simulation tools for high power rocketry.',
    },
    {
      start: '2026-07-01',
      title: 'QUT Executive Deans’ Commendation for Academic Excellence',
      org: 'Queensland University of Technology',
      kind: 'award',
      summary:
        'Awarded to undergraduate students who achieve a semester GPA of 6.5 or higher (on a 7.0 scale) while completing at least 24 credit points.',
    },
    {
      start: '2025-06-01',
      end: null,
      title: 'Student Ambassador',
      org: 'QUT Faculty of Engineering',
      kind: 'work',
      summary:
        'I help develop and run STEM workshops and presentations for local high school students, highlighting the degrees and majors available at QUT, and represent QUT at events with insights into student life and academic opportunities.',
    },
    {
      start: '2025-12-19',
      end: null,
      title: 'Vice Chair, Emerging Professionals Committee',
      org: 'Australian Computer Society (QLD)',
      kind: 'community',
      summary: 'Joined the committee in December 2025 and became Vice Chair in January 2026.',
    },
    {
      start: '2022-10-19',
      title: "ADF Future Innovator's Award",
      org: 'Kenmore State High School',
      kind: 'award',
      summary: 'Award for demonstrating achievement, motivation, and innovation in STEM.',
    },
  ],
  education: [
    {
      institution: 'Queensland University of Technology',
      qualification: 'Bachelor of Engineering (Honours) (Computer & Software Systems)',
      start: '2023-02-27',
    },
    {
      institution: 'Kenmore State High School',
      qualification: 'High School Diploma (QCE)',
      start: '2017-01-23',
      end: '2022-11-18',
    },
  ],
  highlights: [
    { text: '4th of 90+ teams in my first CTF, at CrikeyCon 2025 with the QUT Cyber Security Club' },
  ],
} satisfies z.input<typeof s.aboutSchema>
