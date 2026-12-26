import { expect, it } from 'vitest'
import { resultEra } from './scoring'

it('dates the website by the average answer', () => {
  expect(resultEra([0, 0, 0, 0, 0])).toBe('1998')
  expect(resultEra([0, 1, 1, 1, 2])).toBe('2008')
  expect(resultEra([3, 1, 2, 3, 2])).toBe('2013')
  expect(resultEra([3, 3, 3, 3, 1])).toBe('today')
})
