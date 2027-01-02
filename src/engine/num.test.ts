import { describe, it, expect } from 'vitest'
import { D, formatMoney, formatRate, formatInt, formatQty } from './num'

describe('formatMoney', () => {
  it('shows cents for small amounts', () => {
    expect(formatMoney(D(0), false)).toBe('$0.00')
    expect(formatMoney(D(4), false)).toBe('$4.00')
    expect(formatMoney(D(4.28), false)).toBe('$4.28')
  })

  it('groups thousands when not abbreviating', () => {
    expect(formatMoney(D(1234), false)).toBe('$1,234')
    expect(formatMoney(D(1234567), false)).toBe('$1,234,567')
  })

  it('abbreviates with suffixes when enabled', () => {
    expect(formatMoney(D(1234), true)).toBe('$1.23K')
    expect(formatMoney(D(1234567), true)).toBe('$1.23M')
    expect(formatMoney(D('1e12'), true)).toBe('$1.00T')
  })

  it('does not lose a dollar to binary rounding', () => {
    for (const n of [
      818775, 8002835, 204729102, 999999999, 265099880340, 99999999999999,
    ]) {
      expect(formatMoney(D(n), false)).toBe('$' + n.toLocaleString('en-US'))
      expect(formatQty(D(n), false)).toBe(n.toLocaleString('en-US'))
    }
    expect(formatMoney(D(1234.99), false)).toBe('$1,234') // still never more than you have
  })

  it('moves to the next unit when rounding reaches 1000', () => {
    expect(formatMoney(D(999994), true)).toBe('$999.99K')
    expect(formatMoney(D(999999), true)).toBe('$1.00M')
    expect(formatQty(D(999999999), true)).toBe('1.00B')
    expect(formatMoney(D('9.99999e35'), true)).toBe('$1.00e36')
    expect(formatMoney(D('9.9999e15'), false)).toBe('$1.00e16')
  })

  it('has no minus sign on zero', () => {
    expect(formatMoney(D(-0.001), false)).toBe('$0.00')
    expect(formatMoney(D(-0.01), false)).toBe('-$0.01')
  })

  it('falls back to scientific for very large numbers', () => {
    const s = formatMoney(D('1e40'), true)
    expect(s.startsWith('$')).toBe(true)
    expect(s).toContain('e')
  })
})

describe('formatRate / formatInt', () => {
  it('adds a per-second suffix', () => {
    expect(formatRate(D(12), false)).toBe('$12.00/s')
  })

  it('formats integer counts with grouping', () => {
    expect(formatInt(1500)).toBe('1,500')
  })
})
