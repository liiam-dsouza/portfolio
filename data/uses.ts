import type { z } from 'zod'
import type * as s from './schema'

// TODO(Liam): hardware, terminal, editor, dotfiles, homelab. Renders on /uses (P3).
export default [] satisfies z.input<typeof s.usesGroupSchema>[]
