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
    // RSA 4096 key, created 2026-09-09. public/pgp.asc is its exported public key:
    // gpg --armor --export-options export-minimal --export <fingerprint> > public/pgp.asc
    fingerprint: 'FDCD714564120D29415E95A76C71C8D49A25AB3E',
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
  cv: '/liam-dsouza-cv.pdf',
  // TODO(Liam): set to the site's source repo URL if it's public.
  repo: undefined,
  // First commit of this repo. TODO(Liam): change to the launch date if you prefer.
  uptimeSince: '2026-11-30',
  nav: [
    { label: 'PROJECTS', to: '/projects' },
    { label: 'WRITING', to: '/writing' },
    { label: 'WORKSHOPS', to: '/workshops' },
    { label: 'SPEAKING', to: '/speaking' },
    { label: 'GARDEN', to: '/garden' },
    { label: 'ABOUT', to: '/about' },
    { label: 'CONTACT', to: '/contact' },
  ],
  footer: [
    {
      heading: 'EXPLORE',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Projects', href: '/projects' },
        { label: 'Writing', href: '/writing' },
        { label: 'Garden', href: '/garden' },
      ],
    },
    {
      heading: 'TAKE PART',
      links: [
        { label: 'Workshops', href: '/workshops' },
        { label: 'Speaking', href: '/speaking' },
        { label: 'Community', href: '/community' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      heading: 'BEHIND THE SCENES',
      links: [
        { label: 'Now', href: '/now' },
        { label: 'Uses', href: '/uses' },
        { label: 'Colophon', href: '/colophon' },
        { label: 'RSS feed', href: '/rss.xml' },
      ],
    },
    {
      heading: 'SECRETS',
      links: [
        { label: 'Terminal', href: '/terminal' },
        { label: 'Achievements', href: '/achievements' },
        { label: 'Capture the flag', href: '/flag' },
        { label: 'Hire me', href: '/hire-me' },
      ],
    },
  ],
  analytics: { provider: null },
  seo: { titleTemplate: "%s // Liam D'Souza" },
  theme: { default: 'system' },
  cta: {
    heading: 'Building something, running an event, or hiring for 2027?',
    body: "I'm always up for a chat about software, community and teaching tech. Email is the fastest way to reach me.",
  },
} satisfies z.input<typeof s.siteSchema>
