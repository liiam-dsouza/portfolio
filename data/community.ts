import type { z } from 'zod'
import type * as s from './schema'

// Roles are from the brief. TODO(Liam): add start dates, one-line summaries and links.
export default [
  {
    org: 'Australian Computer Society, Queensland',
    role: 'Vice Chair, Emerging Professionals Committee',
    code: 'ACS_QLD_EPC',
    start: '2026-01-01',
    end: '2026-11-30',
    featured: true,
    summary: 'Facilitated events for early career professionals.',
  },
  {
    org: 'QUT AI & ML Society',
    role: 'Co-founder',
    code: 'QUT_AIML',
    start: '2025-05-01',
    end: '2025-06-30',
    summary:
      "Co-founded Queensland's largest university society for artificial intelligence and machine learning.",
  },
  {
    org: 'Tech Industry Night',
    role: 'Chairman of the Executive Board',
    code: 'TECH_INDUSTRY_NIGHT',
    featured: true,
    start: '2025-03-01',
    summary:
      "Brought together and a 12-club team to deliver QUT's flagship tech networking night, handling speakers, the website and MC duties.",
  },
  {
    org: 'Queensland University of Technology',
    role: 'Student Ambassador',
    code: 'QUT_AMBASSADOR',
    start: '2025-06-01',
    featured: true,
    summary:
      'Worked with the Faculty of Engineering to develop and run high school engagement activities to promote studying in STEM.',
  },
  {
    org: 'Mech Mayhem',
    role: 'Workshop Facilitator',
    code: 'STEM_OUTREACH',
    start: '2025-09-01',
    summary: 'Helped organise and deliver robotics workshops for high school students.',
  },
] satisfies z.input<typeof s.communityRoleSchema>[]
