import type { z } from 'zod'
import type * as s from './schema'

// Boot sequence (§6). Plays once per browser session on the first visit to /. Keep it ≤ ~4s total,
// truthful and playful. delayMs = pause before the line appears.
export default {
  lines: [
    { text: 'mounting /home/liam', status: 'ok', delayMs: 90 },
    { text: 'loading brand colour 0x0000FF', status: 'ok', delayMs: 110 },
    { text: 'starting community services', status: 'ok', delayMs: 120 },
    { text: 'disabling trackers (there were none)', status: 'ok', delayMs: 110 },
    { text: 'handwriting.service', status: 'pending', delayMs: 140 },
  ],
  outro: ['> welcome.', 'launching liamdsouza.com …'],
  skipHint: 'press any key to skip',
} satisfies z.input<typeof s.bootSchema>
