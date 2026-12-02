import type { z } from 'zod'
import type * as s from './schema'

// Tools I actually use. Descriptions for the dev tools and the learning list come from the old site's /resources.
// TODO(Liam): add a note for the MacBook, and a Homelab group if you want one.
export default [
  {
    name: 'Hardware',
    items: [{ name: '2026 MacBook Pro (M5 Pro)' }],
  },
  {
    name: 'Terminal',
    items: [
      {
        name: 'Kitty',
        note: 'With zsh, powerlevel10k and fastfetch.',
        url: 'https://sw.kovidgoyal.net/kitty/',
      },
      {
        name: 'LazyGit',
        note: 'A terminal UI for git commands, making it easier to manage repositories from the command line.',
        url: 'https://github.com/jesseduffield/lazygit',
      },
    ],
  },
  {
    name: 'Editor',
    items: [
      {
        name: 'Visual Studio Code',
        note: 'A powerful, extensible code editor with a rich ecosystem of plugins and features.',
        url: 'https://code.visualstudio.com/',
      },
      {
        name: 'My VS Code configuration',
        note: 'A minimal, version-controlled setup: Catppuccin Mocha, JetBrains Mono, relative line numbers and a hidden-chrome UI.',
        url: 'https://github.com/liiam-dsouza/visual-studio-code-configuration',
      },
    ],
  },
  {
    name: 'Development',
    items: [
      {
        name: 'Docker',
        note: 'A platform designed to help developers build, share, and run container applications.',
        url: 'https://www.docker.com/',
      },
      {
        name: 'pnpm',
        note: 'A fast, disk space-efficient package manager for JavaScript and Node.js projects.',
        url: 'https://pnpm.io/',
      },
      {
        name: 'GitHub',
        note: 'A platform for version control and collaboration, allowing developers to host and review code.',
        url: 'https://github.com/',
      },
    ],
  },
  {
    name: 'Learning',
    items: [
      {
        name: 'Build Your Own X',
        note: 'A collection of tutorials that guide you through building your own implementations of various technologies from scratch.',
        url: 'https://github.com/codecrafters-io/build-your-own-x',
      },
      {
        name: 'Eloquent JavaScript',
        note: 'A modern introduction to programming using JavaScript, covering both basic and advanced topics.',
        url: 'https://eloquentjavascript.net/',
      },
      {
        name: 'Why Language Models Hallucinate',
        note: 'An in-depth look at why large language models sometimes produce incorrect or nonsensical information.',
        url: 'https://openai.com/index/why-language-models-hallucinate/',
      },
      {
        name: 'Network Chuck (YouTube)',
        note: 'Great tutorials and explanations on networking, cloud computing, and various IT topics.',
        url: 'https://www.youtube.com/@NetworkChuck',
      },
      {
        name: 'Dreams of Code (YouTube)',
        note: 'Computer Science, Software Engineering, Development and Programming Tutorials.',
        url: 'https://www.youtube.com/@DreamsOfCode',
      },
      {
        name: 'typecraft (YouTube)',
        note: 'Videos on how to master modern programming tools, workflows, and productivity setups.',
        url: 'https://www.youtube.com/@typecraft_dev',
      },
      {
        name: 'Better Stack (YouTube)',
        note: 'Latest tech news and tutorials on web development, programming, and software engineering.',
        url: 'https://www.youtube.com/@betterstack',
      },
      {
        name: 'W3Schools',
        note: 'A comprehensive resource for learning web technologies, including HTML, CSS, JavaScript, and more.',
        url: 'https://www.w3schools.com/',
      },
    ],
  },
] satisfies z.input<typeof s.usesGroupSchema>[]
