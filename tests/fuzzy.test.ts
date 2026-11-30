import { describe, expect, it } from 'vitest'
import { distance, suggest } from '@/lib/fuzzy'

const known = ['/', '/projects', '/writing', '/workshops', '/about', '/now', '/uses']

describe('fuzzy route suggestions', () => {
  it('computes edit distance', () => {
    expect(distance('kitten', 'sitting')).toBe(3)
    expect(distance('', 'abc')).toBe(3)
  })
  it('suggests typo fixes and nested paths', () => {
    expect(suggest('/projetcs', known)[0]).toBe('/projects')
    expect(suggest('/writting/some-post', known)[0]).toBe('/writing')
    expect(suggest('/proj', known)).toEqual(['/projects'])
  })
  it('returns nothing for unrelated paths', () => {
    expect(suggest('/zzzzzzzzzzzz', known)).toEqual([])
  })
})
