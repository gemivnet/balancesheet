import { describe, it, expect } from 'vitest'
import { makeWorld } from './worldgen'
import { CIVIC_DEFS } from '../engine/city'

const SHOPS = ['L', 'C', 'R'].map((glyph) => ({
  id: glyph,
  glyph,
  name: glyph,
}))

describe('makeWorld', () => {
  it('draws everything the player owns, whatever the seed', () => {
    // 969375000 is an island too small for five landmarks well apart
    const seeds = [
      969375000,
      ...Array.from({ length: 300 }, (_, i) => i * 3_333_333),
    ]
    for (const seed of seeds) {
      for (const rentals of [0, 20]) {
        const w = makeWorld(seed, SHOPS, rentals, 2)
        const count = (kind: string) =>
          w.tiles.filter((t) => t.owner?.kind === kind).length
        const drawn = [
          count('civic'),
          count('business'),
          count('rental'),
          count('forSale'),
        ]
        expect(drawn, `seed ${seed}, ${rentals} rentals`).toEqual([
          CIVIC_DEFS.length,
          3,
          rentals,
          1,
        ])
      }
    }
  })
})
