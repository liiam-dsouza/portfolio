import type { z } from 'zod'
import type * as s from './schema'

/** Easter-egg copy (§9). Every egg respects the EFFECTS switch and reduced motion. */
export default {
  notFound: { heading: 'No such file or directory', hint: 'Did you mean:' },
  blurTitle: 'come back! ▮',
  console: {
    /** Your fastfetch logo. Also used by the terminal's `neofetch`. */
    banner: [
      '██╗     ██████╗ ',
      '██║     ██╔══██╗',
      '██║     ██║  ██║',
      '██║     ██║  ██║',
      '███████╗██████╔╝',
      '╚══════╝╚═════╝ ',
    ],
    message: "you're curious. I like that. let's talk: hello@liamdsouza.com",
    hint: 'psst: there is a tiny CTF hidden on this site. the robots know where to start.',
  },
  konami: { toast: '↑↑↓↓←→←→BA: cheat code accepted. hidden themes unlocked (⌘K → FUN).' },
  altThemes: [
    { id: 'phosphor', label: 'theme: phosphor green' },
    { id: 'amber', label: 'theme: amber CRT' },
  ],
  rocket: {
    countdown: ['T-3', 'T-2', 'T-1', 'LIFTOFF'],
    art: [
      '    /\\',
      '   /  \\',
      '  | LD |',
      '  |    |',
      ' /|    |\\',
      '/_|____|_\\',
      '   /\\/\\',
      '  ( vv )',
    ],
    toast: 'Ad astra! 🚀',
  },
  screensaver: { idleSeconds: 60, text: 'liam@portfolio:~$ sleep 60 // press any key' },
  ctf: {
    flagHash: '80c9e68a59343140c40e4dbfc2a658c22c8bd688b7e5c5baf42c7d38a315bd3d',
    robots: ['# hello, robot. humans get the next clue: /humans.txt'],
    humans: ['/* CTF */', '  Security people always check /.well-known/ first.'],
    security: ['# CTF: the terminal (press `) keeps a ~/.secrets file. ls -a is your friend.'],
    intro: [
      'You found the flag page. Paste the flag to claim your bragging rights.',
      "Stuck? Open your browser's DevTools console and follow the trail.",
    ],
    success: [
      'FLAG ACCEPTED ✓',
      "Nice work. You followed the trail from the console to robots.txt, humans.txt, security.txt and a base64 secret. That's the kind of curiosity I like working with: say hi at hello@liamdsouza.com and mention the flag.",
    ],
    wrong: 'ACCESS DENIED: that is not the flag. Keep digging.',
  },
  hireMe: 'Bold. I like it. Taking you to the contact page… 😉',
  achievements: [
    { id: 'konami', label: 'Cheat code', hint: 'an old console trick' },
    { id: 'rocket', label: 'Liftoff', hint: 'the logo is clickable. very clickable.' },
    { id: 'secrets', label: 'Snoop', hint: 'dotfiles are hidden for a reason' },
    { id: 'ctf', label: 'Capture the flag', hint: 'start in the console' },
    { id: 'sudo', label: 'Permission denied', hint: 'ask nicely as root' },
    { id: 'rmrf', label: 'Chaos monkey', hint: 'the most dangerous command' },
    { id: 'vim', label: 'Escaped vim', hint: 'enter, then leave' },
    { id: 'screensaver', label: 'AFK', hint: 'wait a minute' },
    { id: '404', label: 'Lost', hint: 'go somewhere that does not exist' },
    { id: 'hire-me', label: 'Bold move', hint: '/hire-me' },
    { id: 'terminal', label: 'Shell access', hint: 'there is a terminal behind the backtick' },
    { id: 'palette', label: 'Power user', hint: '⌘K' },
    { id: 'lights', label: 'Lights out', hint: 'flip the theme' },
    { id: 'retro', label: 'Retro', hint: 'cheat codes unlock new colours' },
    { id: 'cowsay', label: 'Moo', hint: 'a cow has something to say' },
    { id: 'hack', label: 'Hackerman', hint: 'hack the planet' },
    { id: 'night-owl', label: 'Night owl', hint: 'visit after midnight' },
    { id: 'welcome-back', label: 'Welcome back', hint: 'wander off to another tab, then return' },
    { id: 'trophy', label: 'Trophy room', hint: 'cd /achievements' },
    { id: 'glitch', label: 'Glitch', hint: 'hover over the photo' },
    { id: 'fortune', label: 'Fortune seeker', hint: 'the footer has more to say' },
    // Unlocked automatically once every other achievement is found.
    { id: 'completionist', label: 'Completionist', hint: 'find everything else' },
  ],
} satisfies z.input<typeof s.eggsSchema>
