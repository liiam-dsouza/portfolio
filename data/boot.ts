import type { z } from 'zod'
import type * as s from './schema'

// Boot sequence (P4). Keep lines truthful and playful.
export default {
  lines: [
    { text: 'mounting /home/liam', status: 'ok', delayMs: 120 },
    { text: 'loading brand colour 0x0000FF', status: 'ok', delayMs: 120 },
    { text: 'starting community services', status: 'ok', delayMs: 160 },
    { text: 'handwriting.service', status: 'pending', delayMs: 200 },
  ],
} satisfies z.input<typeof s.bootSchema>
