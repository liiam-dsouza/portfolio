import type { z } from 'zod'
import type * as s from './schema'

// More eggs arrive in P5.
export default {
  notFound: { heading: 'No such file or directory', hint: 'Did you mean:' },
  blurTitle: 'come back! ▮',
} satisfies z.input<typeof s.eggsSchema>
