import { describe, expect, it } from 'vitest'
import { Engine } from './engine'
import { initialState } from './state'
import { applyOffline } from './offline'
import { D } from './num'

describe('offline earnings', () => {
  it('does not count the money you put into a bond as earned', () => {
    const e = new Engine(initialState())
    e.state.cash = D(100_000)
    e.buyBond('b_long') // 100,000 at 30%
    e.state.lastSaved = 0
    const res = applyOffline(e, 3600_000)
    expect(e.state.cash.toNumber()).toBeCloseTo(130_000)
    expect(res!.earned.toNumber()).toBeCloseTo(30_000)
  })

  it('says what the loan grew by', () => {
    const state = initialState()
    state.rentals = 1
    state.finance.debt = D(1000)
    const off = applyOffline(new Engine(state), state.lastSaved + 300_000)!
    expect(off.earned.toNumber()).toBe(2400) // 8 a second
    expect(off.interest.toNumber()).toBe(120) // one game year at 12%
  })
})
