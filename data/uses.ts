import type { z } from 'zod'
import type * as s from './schema'

// TODO(Liam): hardware, terminal, editor, dotfiles, homelab. SAMPLE groups are draft (dev/preview only).
export default [
  {
    name: 'Hardware',
    items: [
      { name: '[SAMPLE] Laptop model', note: 'what you use it for' },
      { name: '[SAMPLE] Raspberry Pi 4', note: 'homelab node', url: 'https://www.raspberrypi.com' },
    ],
    draft: true,
  },
  {
    name: 'Terminal & editor',
    items: [
      { name: '[SAMPLE] Shell + prompt', note: 'e.g. zsh + starship' },
      { name: '[SAMPLE] Editor', note: 'theme, font, favourite extensions' },
    ],
    draft: true,
  },
  {
    name: 'Homelab',
    items: [{ name: '[SAMPLE] Self-hosted service', note: 'what it runs and why' }],
    draft: true,
  },
] satisfies z.input<typeof s.usesGroupSchema>[]
