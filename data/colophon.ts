import type { z } from 'zod'
import type * as s from './schema'

export default {
  intro: [
    'This site is a static, prerendered React app. Every page is plain HTML before any JavaScript runs, there are no trackers, and all content lives in a /data folder of TypeScript and MDX files.',
    'The look borrows from spec sheets and terminals: monospace labels, hard edges, one brand blue.',
  ],
  stack: [
    { label: 'FRAMEWORK', value: 'React 19 + Vite + TypeScript', url: 'https://vite.dev' },
    { label: 'PRERENDER', value: 'vite-react-ssg + React Router' },
    { label: 'STYLING', value: 'Tailwind CSS v4 + shadcn/ui (radius 0)', url: 'https://tailwindcss.com' },
    { label: 'MOTION', value: 'motion', url: 'https://motion.dev' },
    { label: 'CONTENT', value: 'MDX + zod-validated data files' },
    { label: 'SYNTAX', value: 'Shiki, Catppuccin Latte / Mocha', url: 'https://catppuccin.com' },
    { label: 'TYPE', value: 'JetBrains Mono (UI), Inter (prose)' },
    { label: 'LOGO', value: "Liam's handwriting in Linotype Feltpen, traced to SVG" },
    { label: 'ANALYTICS', value: 'None' },
  ],
  // Newest first. url is optional: a site path (/writing/...) or a full URL.
  changelog: [
    // 2026-12-02: first real content, plus features built around it
    { date: '2026-12-02', text: 'Changelog: this list is now hand-picked instead of raw commits' },
    {
      date: '2026-12-02',
      text: 'Projects: PawPedia, Penny, Property Tycoon RL and my VS Code configuration',
      url: '/projects',
    },
    {
      date: '2026-12-02',
      text: 'Writing: first posts, on RSA and Shor’s algorithm, AI tools for students, web dev and my year',
      url: '/writing',
    },
    {
      date: '2026-12-02',
      text: 'Workshops: Docker MCP Toolkit & n8n agents, and a Pokédex AI agent with n8n',
      url: '/workshops',
    },
    { date: '2026-12-02', text: 'Speaking: talks, panels and MC gigs back to 2024', url: '/speaking' },
    { date: '2026-12-02', text: 'Garden: first snippet, a tiny slugify helper', url: '/garden' },
    {
      date: '2026-12-02',
      text: 'Writing: filter by post type and topic, related posts, author block, tables in posts',
    },
    { date: '2026-12-02', text: 'Workshops: previous/next links between workshops' },
    { date: '2026-12-02', text: 'Footer: a site map and an uptime counter' },
    { date: '2026-12-02', text: 'Now: shows how long ago the page was updated' },
    { date: '2026-12-02', text: 'Terminal: new uptime and random commands, and cleaner ASCII art' },
    { date: '2026-12-02', text: 'Easter eggs: 12 more achievements to find, and somewhere to track them' },
    // 2026-11-30: v2 built from scratch
    { date: '2026-11-30', text: 'Projects: OPEN_REPOSITORY button on every project with a repo' },
    {
      date: '2026-11-30',
      text: 'Accessibility and security: WCAG 2.2 AA on every page, in light and dark, and a strict CSP',
    },
    { date: '2026-11-30', text: 'Easter eggs, achievements and a mini-CTF. Look around' },
    {
      date: '2026-11-30',
      text: 'Command palette (⌘K), keyboard shortcuts, a working terminal and a boot sequence',
    },
    {
      date: '2026-11-30',
      text: 'Content pages for projects, writing, workshops, speaking, garden, about, uses and now, with RSS feeds and social preview images',
    },
    { date: '2026-11-30', text: 'Code blocks that follow light and dark mode (Catppuccin)' },
    { date: '2026-11-30', text: 'Home dashboard: projects, writing, talks, community, garden and skills' },
    { date: '2026-11-30', text: 'Header, footer, theme and effects toggles, and a terminal-style 404' },
    { date: '2026-11-30', text: 'Site v2: rebuilt from scratch as a prerendered React site' },
  ],
} satisfies z.input<typeof s.colophonSchema>
