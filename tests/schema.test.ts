import { describe, expect, it } from 'vitest'
import { postSchema, posts, projectSchema, relatedPosts, validate } from '@data'

describe('data validation', () => {
  it('rejects a bad entry and names the file and field', () => {
    const bad = { title: 'X', summary: 'Y', date: '14/04/2026', tech: 'react', tags: [] }
    expect(() => validate(projectSchema, bad, 'data/projects/x.mdx')).toThrowError(
      /Invalid content in data\/projects\/x\.mdx:[\s\S]*date: must be an ISO date[\s\S]*tech:/,
    )
  })

  it('accepts a minimal valid project', () => {
    const ok = { title: 'X', summary: 'Y', date: '2026-04-14', tech: [], tags: [] }
    expect(validate(projectSchema, ok, 'x').title).toBe('X')
  })
})

describe('writing tags', () => {
  const base = { title: 'X', summary: 'Y', date: '2026-01-01', type: 'guide' }
  it('accepts topics from the vocabulary', () => {
    expect(validate(postSchema, { ...base, tags: ['ai', 'study'] }, 'x').tags).toEqual(['ai', 'study'])
  })
  it('rejects an unknown tag and lists the allowed ones', () => {
    expect(() => validate(postSchema, { ...base, tags: ['ollama'] }, 'data/writing/x.mdx')).toThrowError(
      /tags must come from: ai, aerospace/,
    )
  })
  it('rejects more than three tags, and an unknown type', () => {
    expect(() => validate(postSchema, { ...base, tags: ['ai', 'web', 'cloud', 'tools'] }, 'x')).toThrowError(
      /at most 3/,
    )
    expect(() => validate(postSchema, { ...base, type: 'rant', tags: ['ai'] }, 'x')).toThrowError(
      /type must be one of/,
    )
  })
})

describe('relatedPosts', () => {
  it('returns other posts sharing a tag, best match first', () => {
    for (const p of posts) {
      const rel = relatedPosts(p.slug)
      const score = (r: (typeof posts)[number]) => r.tags.filter((t) => p.tags.includes(t)).length
      expect(rel.length).toBeLessThanOrEqual(3)
      expect(rel.every((r) => r.slug !== p.slug && score(r) > 0)).toBe(true)
      expect(rel.map(score)).toEqual(rel.map(score).sort((a, b) => b - a))
    }
  })
})
