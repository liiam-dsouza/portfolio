import { describe, expect, it } from 'vitest'
import { projectSchema, validate } from '@data'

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
