import { describe, expect, it } from 'vitest'
import { isValidProjectUrl } from '../../src/sections/projects/ProjectEditDialog'

describe('Project WebID validation', () => {
  it('accepts WebIDs whose profile document is under a Pod path', () => {
    expect(isValidProjectUrl('https://sharonsolidosplayground.com/animalfarmproject/profile/card#me')).toBe(true)
  })

  it('continues requiring the WebID fragment and profile document path', () => {
    expect(isValidProjectUrl('https://example.com/profile/card')).toBe(false)
    expect(isValidProjectUrl('https://example.com/animalfarmproject/profile/card#you')).toBe(false)
    expect(isValidProjectUrl('https://example.com/animalfarmproject/profile#me')).toBe(false)
  })
})
