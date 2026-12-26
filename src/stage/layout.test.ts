import { describe, expect, it } from 'vitest'
import { stageLayout } from './layout'

const desk = { width: 1200, height: 800 }
const pocket = { width: 370, height: 400 }

describe('stageLayout', () => {
  it('shows a computer page at full size when there is room', () => {
    expect(stageLayout('computer', desk)).toMatchObject({ pageWidth: 1200, zoom: 1, border: 0 })
  })

  it('shrinks a computer page on a narrow screen', () => {
    expect(stageLayout('computer', { width: 540, height: 600 })).toMatchObject({ pageWidth: 1080, zoom: 0.5 })
  })

  it('squeezes an old page into the phone and keeps a responsive one readable', () => {
    expect(stageLayout('phone', desk, 980).zoom).toBeLessThan(0.4)
    expect(stageLayout('phone', desk)).toMatchObject({ width: 375, zoom: 1 })
  })

  it('drops the phone case on a real phone', () => {
    expect(stageLayout('phone', pocket)).toMatchObject({ width: 370, zoom: 1, border: 0 })
  })
})
