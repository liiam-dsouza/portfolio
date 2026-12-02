import type { z } from 'zod'
import type * as s from './schema'

// Talks, panels and hosting. Copy for 2024–2025 entries comes from the old site's speaking page.
// role: Speaker | Panelist | Moderator | MC | Host. The first `featured` talk with an image is shown on the home page.
// Only events with a photo of Liam taking part get an image. TODO(Liam): AgentCon and 2025 Tech Industry Night photos.
export default [
  {
    event: 'Tech Industry Night',
    talkTitle: '',
    abstract: 'Flagship industry networking event for STEM students at QUT.',
    date: '2026-08-14',
    role: 'MC',
  },
  {
    event: 'ACS Level Up @ Supanova Comic Con & Gaming',
    talkTitle: 'Real Stories, Real Success: Tech Internship & Graduate Program Insights',
    date: '2025-11-07',
    role: 'Moderator',
    abstract:
      'Moderated the ACS Level Up Panel at Supanova Pop Culture Expo, discussing internships and graduate roles with industry professionals.',
    image: {
      src: '/images/writing/year-in-review/supanova.webp',
      alt: 'Liam moderating a four-person panel on stage in front of a Supanova backdrop',
      caption: 'LEVEL UP // SUPANOVA',
    },
    // Shows on the home page until AgentCon has a photo.
    featured: true,
    links: [{ label: 'WRITEUP', href: '/writing/year-in-review' }],
  },
  {
    event: 'AgentCon Brisbane',
    talkTitle: "Shaping Tomorrow's Intelligence",
    date: '2025-11-01',
    location: 'Brisbane',
    role: 'Speaker',
    abstract:
      "Presented my talk 'Shaping Tomorrow's Intelligence' at AgentCon Brisbane, discussing what's currently possible with AI, the future of agents and their impact on society.",
    links: [
      { label: 'WORKSHOP', href: '/workshops/docker-n8n' },
      { label: 'WRITEUP', href: '/writing/year-in-review' },
    ],
    featured: true,
  },
  {
    event: 'Mech Mayhem: Robotics, Aerospace & STEM Showcase',
    talkTitle: 'MC and panel moderator',
    date: '2025-10-11',
    location: 'QUT Gardens Point, Brisbane',
    role: 'MC',
    abstract:
      'Hosted the Mech Mayhem Robotics, Aerospace & STEM Showcase, facilitating the event and introducing various segments and speakers. Also moderated a panel discussing innovations in robotics and aerospace with industry experts.',
  },
  {
    event: '2025 Tech Industry Night: Cyber, AI & You',
    talkTitle: 'MC and panel moderator',
    date: '2025-08-22',
    location: 'QUT Gardens Point, Brisbane',
    role: 'MC',
    abstract:
      "Hosted QUT's 2025 Tech Industry Night, guiding attendees through the evening's agenda and introducing speakers and panelists. Additionally, I moderated a panel discussion, facilitating conversations on the latest advancements in technology and their implications for future careers.",
    links: [{ label: 'WRITEUP', href: '/writing/year-in-review' }],
  },
  {
    event: 'ACS QLD EPC: AI in Action',
    talkTitle: 'AI in Action: How can you make AI work for you?',
    date: '2025-07-10',
    location: 'Brisbane',
    role: 'Speaker',
    abstract:
      "Presented at the ACS QLD Emerging Professionals Committee 'AI in Action' event, exploring practical applications of AI technologies for students.",
    image: {
      src: '/images/writing/year-in-review/acs-ai-in-action.webp',
      alt: 'Liam presenting at a lectern beside a large screen showing a demo, at the ACS AI in Action event',
      caption: 'AI IN ACTION // ACS QLD',
    },
    links: [{ label: 'WRITEUP', href: '/writing/year-in-review' }],
  },
  {
    event: '2024 Tech Industry Night: Quantum Leap',
    talkTitle: 'Panel: emerging trends in technology and career development',
    date: '2024-09-19',
    location: 'QUT, Brisbane',
    role: 'Moderator',
    abstract:
      "Moderated a panel discussion at QUT's 2024 Tech Industry Night, engaging with industry professionals on emerging trends in technology and career development.",
  },
] satisfies z.input<typeof s.talkSchema>[]
