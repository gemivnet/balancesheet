// Big-number helpers + formatters. Money/resources use break_infinity's Decimal
// from day one so the game never caps out. The formatter shows realistic
// currency early; the abbreviated (1.2K / 3.4M) style is unlocked as a "UI upgrade".

import Decimal from 'break_infinity.js'

export type Num = number | string | Decimal

/** Shorthand for `new Decimal(x)`. */
export const D = (x: Num = 0): Decimal => new Decimal(x)

const SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc']

/** Format a money amount, e.g. `$1,234.56` or (abbreviated) `$4.56M`. */
export function formatMoney(value: Decimal, abbreviate: boolean): string {
  const negative = value.lt(0)
  const d = negative ? value.abs() : value
  const text = formatAmount(d, abbreviate)
  return (negative && text !== '0.00' ? '-' : '') + '$' + text
}

/** Format a per-second rate, e.g. `$12.00/s`. */
export function formatRate(value: Decimal, abbreviate: boolean): string {
  return formatMoney(value, abbreviate) + '/s'
}

function formatAmount(d: Decimal, abbreviate: boolean): string {
  if (d.lt(1000)) {
    // Small amounts always show cents: 4 -> "4.00".
    return d.toNumber().toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }
  return formatBig(d, abbreviate)
}

/** 1,000 and up. Grounded display: grouped integers up to 1e15, scientific beyond. */
function formatBig(d: Decimal, abbreviate: boolean): string {
  const exp = Math.floor(d.log10())
  if (!abbreviate) {
    if (exp >= 15) return toSci(d, exp)
    // 818775 may be held as 818774.9999999999: that is not a dollar less.
    const n = d.toNumber()
    return Math.floor(n + n * 4.5e-16).toLocaleString('en-US')
  }
  const scaled = (tier: number) => d.div(new Decimal(10).pow(tier * 3)).toNumber().toFixed(2)
  let tier = Math.floor(exp / 3)
  if (scaled(tier) === '1000.00') tier++ // 999,999 is 1.00M, not 1000.00K
  return tier < SUFFIXES.length ? scaled(tier) + SUFFIXES[tier] : toSci(d, exp)
}

function toSci(d: Decimal, exp: number): string {
  const mantissa = d.div(new Decimal(10).pow(exp)).toNumber().toFixed(2)
  return mantissa === '10.00' ? `1.00e${exp + 1}` : `${mantissa}e${exp}`
}

/** Format an integer count (e.g. units owned). */
export function formatInt(n: number): string {
  return Math.floor(n).toLocaleString('en-US')
}

/** Format a resource quantity (no `$`); whole numbers stay clean, big piles abbreviate. */
export function formatQty(value: Decimal, abbreviate: boolean): string {
  const negative = value.lt(0)
  const d = negative ? value.abs() : value
  const sign = negative ? '-' : ''
  if (d.lt(1000)) {
    const n = d.toNumber()
    return sign + (Number.isInteger(n) ? String(n) : n.toFixed(1))
  }
  return sign + formatBig(d, abbreviate)
}
