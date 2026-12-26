import { describe, expect, it } from 'vitest'
import { isOpen } from './bakery'

describe('isOpen', () => {
  it.each([
    ['Monday 5:59', '2026-01-05T05:59:00+01:00', false],
    ['Monday 6:00', '2026-01-05T06:00:00+01:00', true],
    ['Monday 17:59', '2026-01-05T17:59:00+01:00', true],
    ['Monday 18:00', '2026-01-05T18:00:00+01:00', false],
    ['Saturday 14:00', '2026-01-10T14:00:00+01:00', false],
    ['Sunday noon', '2026-01-11T12:00:00+01:00', false],
    ['summer time', '2026-07-06T06:00:00+02:00', true],
  ])('%s in Warsaw', (_, time, expected) => {
    expect(isOpen(new Date(time))).toBe(expected)
  })
})
