// UI theme tiers. The player unlocks these by buying "UI upgrades" — upgrading the
// interface is part of progression. The App puts `data-look="<id>"` on <html>, and
// these CSS variables drive the look. A look is a color set for the stylesheet library.

import type { ThemeId } from '../engine/types'

export interface ThemeMeta {
  id: ThemeId
  label: string
  note: string
  /** dark looks also switch the library to its dark values (status colors, shadows) */
  dark?: boolean
}

export const THEMES: Record<ThemeId, ThemeMeta> = {
  mono: {
    id: 'mono',
    label: 'Monochrome',
    note: 'Black & white ASCII — where every tycoon starts.',
  },
  gray: {
    id: 'gray',
    label: 'Grayscale',
    note: 'A touch of gray. The empire is taking shape.',
  },
  dark: {
    id: 'dark',
    label: 'Dark Terminal',
    note: 'White on black — classic CRT glow.',
    dark: true,
  },
  amber: {
    id: 'amber',
    label: 'Amber Monitor',
    note: 'Warm amber phosphor.',
    dark: true,
  },
  blue: {
    id: 'blue',
    label: 'Blueprint',
    note: 'Cool blueprint blues.',
    dark: true,
  },
}
