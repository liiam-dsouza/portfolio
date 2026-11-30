import type { z } from 'zod'
import type * as s from './schema'

// SAMPLE entries (draft: true) so the layout renders in dev. TODO(Liam): replace with real talks.
export default [
  {
    event: '[SAMPLE] Example Student Tech Summit',
    talkTitle: 'Sample talk title: getting started in tech communities',
    date: '2026-08-12',
    location: 'Brisbane',
    role: 'Speaker',
    abstract: 'SAMPLE abstract: two or three sentences on what the talk covered and who it was for.',
    image: {
      src: '/images/sample-talk.svg',
      alt: 'Placeholder for a stage photo',
      caption: 'STAGE_ARCHIVE // SAMPLE',
    },
    slides: '/resources/sample-slides.pdf',
    recording: 'https://example.com/recording',
    featured: true,
    draft: true,
  },
  {
    event: '[SAMPLE] Example Industry Night',
    talkTitle: 'Sample panel: from student to emerging professional',
    date: '2026-05-20',
    role: 'Panelist',
    draft: true,
  },
  {
    event: '[SAMPLE] Example Society Meetup',
    talkTitle: 'Sample MC slot for an evening of lightning talks',
    date: '2025-10-02',
    role: 'MC',
    slides: '/resources/sample-slides.pdf',
    draft: true,
  },
] satisfies z.input<typeof s.talkSchema>[]
