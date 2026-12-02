import type { z } from 'zod'
import type * as s from './schema'

// Workshops. Page bodies live in data/workshops/<slug>.mdx; downloadable files go in public/resources/.
export default [
  {
    slug: 'docker-n8n',
    title: 'Docker MCP Toolkit & n8n AI Agents Workshop',
    summary:
      'A hands-on workshop exploring how to leverage Docker MCP Toolkit and n8n AI Agents for building intelligent applications.',
    audience: 'Students',
    duration: '2h',
    level: 'beginner',
    topics: ['ai agents', 'docker', 'mcp', 'n8n'],
    resources: [
      {
        label: 'DOCKER-MCP-TOOLKIT-DOCS',
        path: 'https://docs.docker.com/ai/mcp-catalog-and-toolkit/',
        type: 'link',
      },
      { label: 'DOCKER-MCP-CATALOG', path: 'https://hub.docker.com/mcp', type: 'link' },
      {
        label: 'N8N-MCP-CLIENT-TOOL-DOCS',
        path: 'https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/',
        type: 'link',
      },
      { label: 'OLLAMA-MODELS', path: 'https://ollama.com/search', type: 'link' },
    ],
  },
  {
    slug: 'pokedex-agent',
    title: 'Build a Pokédex AI Agent with n8n',
    summary:
      'A beginner-friendly, no-code workshop: build an AI agent in n8n that looks up real Pokémon and item data from PokéAPI and answers through a Pokédex-style web page via webhooks.',
    audience: 'Beginners',
    duration: '1h',
    level: 'beginner',
    topics: ['ai agents', 'n8n', 'webhooks', 'apis'],
    resources: [
      {
        label: 'POKEDEX-FRONTEND.ZIP',
        path: '/resources/pokedex-agent-frontend.zip',
        type: 'zip',
        size: '4 KB',
      },
      { label: 'POKEAPI-DOCS', path: 'https://pokeapi.co/docs/v2', type: 'link' },
      {
        label: 'N8N-AI-AGENT-DOCS',
        path: 'https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/',
        type: 'link',
      },
    ],
  },
] satisfies z.input<typeof s.workshopSchema>[]
