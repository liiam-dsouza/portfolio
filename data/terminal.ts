import type { z } from 'zod'
import type * as s from './schema'

// Fleshed out in P4 (commands, virtual FS). Only `prompt` and `whoami` are used so far.
export default {
  prompt: 'liam@portfolio:~$',
  motd: ['Welcome to liamdsouza.com. Type `help` to get started.'],
  whoami: [
    'whoami → liam // software engineering @ QUT, class of 2027',
    'cat roles.txt → community builder, ACS QLD EPC vice chair',
    'echo $MISSION → educate and inspire with the power of technology',
  ],
  fortunes: [],
  aliases: {},
} satisfies z.input<typeof s.terminalSchema>
