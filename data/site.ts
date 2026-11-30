import type { z } from 'zod'
import type * as s from './schema'

export default {
  name: "Liam D'Souza",
  handle: 'liiam-dsouza',
  domain: 'liamdsouza.com',
  url: 'https://liamdsouza.com',
  tagline: 'Educate and inspire with the power of technology',
  description:
    "Liam D'Souza: Software Engineering student at QUT, community leader and builder. Projects, writing, talks and workshops.",
  email: 'hello@liamdsouza.com',
  pgp: {
    // TODO(Liam): add your 40-hex-char fingerprint and drop the key at public/pgp.asc.
    // While null, the footer PGP item shows a dev-only hint and is hidden in production.
    fingerprint: null,
    publicKeyPath: '/pgp.asc',
  },
  // TODO(Liam): verify handles.
  socials: [
    { id: 'linkedin', url: 'https://linkedin.com/in/liiam-dsouza', handle: '/liiam-dsouza' },
    { id: 'github', url: 'https://github.com/liiam-dsouza', handle: '/liiam-dsouza' },
    { id: 'instagram', url: 'https://instagram.com/liiam_dsouza', handle: '/liiam_dsouza' },
  ],
  // TODO(Liam): confirm you're seeking roles, or set enabled: false.
  status: { enabled: true, label: 'OPEN_TO_GRADUATE_ROLES // 2027' },
  // TODO(Liam): add public/liam-dsouza-cv.pdf and set cv: '/liam-dsouza-cv.pdf'.
  cv: null,
  // TODO(Liam): set to the site's source repo URL if it's public.
  repo: undefined,
  nav: [
    { label: 'PROJECTS', to: '/projects' },
    { label: 'WRITING', to: '/writing' },
    { label: 'WORKSHOPS', to: '/workshops' },
    { label: 'SPEAKING', to: '/speaking' },
    { label: 'GARDEN', to: '/garden' },
    { label: 'ABOUT', to: '/about' },
    { label: 'CONTACT', to: '/contact' },
  ],
  analytics: { provider: null },
  seo: { titleTemplate: "%s // Liam D'Souza" },
  theme: { default: 'system' },
  cta: {
    heading: 'Building something, running an event, or hiring for 2027?',
    body: "I'm always up for a chat about software, community and teaching tech. Email is the fastest way to reach me.",
  },
} satisfies z.input<typeof s.siteSchema>
