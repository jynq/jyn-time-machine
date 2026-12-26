import type { MouseEvent } from 'react'

export type Section = 'products' | 'hours' | 'contact' | 'guestbook'

export const scrollToSection = (section: Section) => (event: MouseEvent) =>
  event.currentTarget
    .closest('[data-bakery]')
    ?.querySelector(`[data-section="${section}"]`)
    ?.scrollIntoView({ block: 'start' })
