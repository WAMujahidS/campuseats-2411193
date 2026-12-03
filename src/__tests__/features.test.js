
import { describe, it, expect } from 'vitest'
import { toggleFavourite } from '../features.js'

describe('toggleFavourite', () => {
  const item = {
    itemId: 'item1',
    vendorId: 'vendor1',
  }

  it('adds an item to favourites', () => {
    const result = toggleFavourite([], item)

    expect(result).toEqual([item])
  })

  it('removes an existing favourite', () => {
    const result = toggleFavourite([item], item)

    expect(result).toEqual([])
  })

  it('returns to the original state when toggled twice', () => {
    const original = []
    const added = toggleFavourite(original, item)
    const removed = toggleFavourite(added, item)

    expect(removed).toEqual(original)
  })

  it('does not modify the original favourites array', () => {
    const original = []
    toggleFavourite(original, item)

    expect(original).toEqual([])
  })
})
