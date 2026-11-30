import type { z } from 'zod'
import type * as s from './schema'

// Roles are from the brief. TODO(Liam): add start dates, one-line summaries and links.
export default [
  {
    org: 'Australian Computer Society, Queensland',
    role: 'Vice Chair, Emerging Professionals Committee',
    code: 'ACS_QLD_EPC',
    featured: true,
  },
  {
    org: 'QUT AI & ML Society',
    role: 'Co-founder',
    code: 'QUT_AIML',
    featured: true,
  },
  {
    org: 'Tech Industry Night',
    role: 'Chairman of the Executive Board',
    code: 'TECH_INDUSTRY_NIGHT',
    featured: true,
  },
  {
    org: 'Queensland University of Technology',
    role: 'Student Ambassador',
    code: 'QUT_AMBASSADOR',
  },
] satisfies z.input<typeof s.communityRoleSchema>[]
