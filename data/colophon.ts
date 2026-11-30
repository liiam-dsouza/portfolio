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
} satisfies z.input<typeof s.colophonSchema>
