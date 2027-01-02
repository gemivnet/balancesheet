import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Engine } from '../engine/engine'
import { initialState } from '../engine/state'
import { serialize, deserialize } from '../engine/save'
import { D } from '../engine/num'

const KEY = 'ascii-tycoon-save'
let store: Map<string, string>

/** Enough of a browser for one tab; localStorage is shared between the tabs of a test. */
async function openTab(hidden = false) {
  const listeners: Record<string, () => void> = {}
  const on = (type: string, fn: () => void) => void (listeners[type] = fn)
  const doc = { hidden, addEventListener: on, removeEventListener: () => {} }
  vi.stubGlobal('document', doc)
  vi.stubGlobal('window', { addEventListener: on, removeEventListener: () => {} })
  vi.resetModules()
  const game = await import('./game.svelte')
  game.startGame()
  const fire = (type: string) => {
    vi.stubGlobal('document', doc)
    listeners[type]?.()
  }
  return {
    game,
    hide: () => ((doc.hidden = true), fire('visibilitychange')),
    show: () => ((doc.hidden = false), fire('visibilitychange'), fire('focus')),
    focus: () => fire('focus'),
    blur: () => fire('blur'),
    press: () => fire('pointerdown'),
    close: () => fire('beforeunload'),
  }
}

const saved = () => deserialize(store.get(KEY)!)

beforeEach(() => {
  store = new Map()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  })
  vi.stubGlobal('requestAnimationFrame', () => 1)
  vi.stubGlobal('cancelAnimationFrame', () => {})
  const e = new Engine(initialState())
  e.state.cash = D(1_000_000)
  e.state.stats.totalClicks = 100
  store.set(KEY, serialize(e.state))
})

describe('importing a file that is not a save', () => {
  it.each(['{}', '[]', '5', '{"name":"some-package","version":"1.0.0"}', '{"cash":"NaN","businesses":{}}'])(
    'refuses %s and keeps the game',
    async (text) => {
      const tab = await openTab()
      expect(tab.game.importSave(text)).toBe(false)
      expect(saved().cash.toNumber()).toBe(1_000_000)
      expect(tab.game.view.clicks).toBe(100)
    },
  )

  it('still accepts an exported save', async () => {
    const tab = await openTab()
    const e = new Engine(initialState())
    e.state.stats.totalClicks = 7
    expect(tab.game.importSave(serialize(e.state))).toBe(true)
    expect(saved().stats.totalClicks).toBe(7)
  })
})

describe('a stored save that cannot be read', () => {
  it('is kept aside when a new game takes its place', async () => {
    store.set(KEY, '{"cash":"12')
    const tab = await openTab()
    tab.blur()
    expect(saved().cash.toNumber()).toBe(0)
    expect(store.get(KEY + '-unreadable')).toBe('{"cash":"12')
  })
})

describe('time away', () => {
  /** Ten rentals and nothing else, so what was earned is rent for the time away. */
  function renter() {
    const e = new Engine(initialState())
    e.state.rentals = 10
    store.set(KEY, serialize(e.state))
    return e.rentPerSec().toNumber()
  }
  beforeEach(() => void vi.useFakeTimers({ now: new Date(2026, 11, 31, 23, 30), toFake: ['Date'] }))
  afterEach(() => void vi.useRealTimers())

  it('counts when the tab was hidden first and closed later, over New Year too', async () => {
    const rent = renter()
    const tab = await openTab()
    tab.hide()
    vi.advanceTimersByTime(3600_000)
    tab.close()
    const again = await openTab()
    expect(again.game.view.offline?.seconds).toBe(3600)
    again.close()
    expect(saved().cash.toNumber()).toBeCloseTo(rent * 3600, 3)
  })

  it('counts once when the computer slept with the game in view', async () => {
    const rent = renter()
    let frame = (_: number) => {}
    vi.stubGlobal('requestAnimationFrame', (f: typeof frame) => ((frame = f), 1))
    const tab = await openTab()
    const t = performance.now()
    vi.advanceTimersByTime(3600_000)
    frame(t) // the frame clock stood still
    frame(t)
    tab.close()
    expect(saved().cash.toNumber()).toBeCloseTo(rent * 3600, 3)
  })

  it('a frame drawn while hidden does not count the time twice', async () => {
    const rent = renter()
    let frame = (_: number) => {}
    vi.stubGlobal('requestAnimationFrame', (f: typeof frame) => ((frame = f), 1))
    const tab = await openTab()
    const t = performance.now()
    tab.hide()
    vi.advanceTimersByTime(3600_000)
    frame(t + 3600_000)
    tab.show()
    tab.close()
    expect(saved().cash.toNumber()).toBeCloseTo(rent * 3600, 3)
  })
})

describe('the game open in two tabs', () => {
  it('closing a forgotten tab does not undo what was played in the other', async () => {
    const old = await openTab()
    old.hide()
    const current = await openTab()
    for (let i = 0; i < 50; i++) current.game.doClick()
    current.close()
    old.close()
    expect(saved().stats.totalClicks).toBe(150)
  })

  it('a tab you come back to continues from what was played in the other', async () => {
    const old = await openTab()
    old.hide()
    const current = await openTab()
    for (let i = 0; i < 50; i++) current.game.doClick()
    current.hide()
    old.show()
    expect(old.game.view.clicks).toBe(150)
    old.game.doClick()
    old.close()
    current.close()
    expect(saved().stats.totalClicks).toBe(151)
  })

  it('opening another tab in the background does not stop this one from saving', async () => {
    const current = await openTab()
    const background = await openTab(true)
    for (let i = 0; i < 50; i++) current.game.doClick()
    current.close()
    background.close()
    expect(saved().stats.totalClicks).toBe(150)
  })

  it('two tabs opened in the background, before any was in use, do not undo each other', async () => {
    const first = await openTab(true)
    const second = await openTab(true)
    first.show()
    for (let i = 0; i < 50; i++) first.game.doClick()
    first.hide()
    second.show()
    expect(second.game.view.clicks).toBe(150)
    second.game.doClick()
    second.close()
    first.close()
    expect(saved().stats.totalClicks).toBe(151)
  })

  it('a tab that cannot write to storage stays playable', async () => {
    const tab = await openTab()
    await openTab()
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
    })
    for (let i = 0; i < 5; i++) {
      tab.press()
      tab.game.doClick()
    }
    tab.focus()
    expect(tab.game.view.clicks).toBe(105)
  })

  it('a tab that lost its turn without losing focus takes it back at the first press', async () => {
    const current = await openTab()
    const other = await openTab() // another window, restored behind this one
    for (let i = 0; i < 50; i++) {
      current.press()
      current.game.doClick()
    }
    current.close()
    other.close()
    expect(saved().stats.totalClicks).toBe(150)
  })

  it('two windows side by side: the one in use is the one that counts', async () => {
    const left = await openTab()
    const right = await openTab()
    right.game.doClick()
    right.blur()
    left.focus()
    expect(left.game.view.clicks).toBe(101)
    left.game.doClick()
    left.blur()
    right.close()
    left.close()
    expect(saved().stats.totalClicks).toBe(102)
  })
})
