export type Device = 'computer' | 'phone'

type Size = { width: number; height: number }

const COMPUTER_MIN_WIDTH = 1080
const PHONE = { width: 375, height: 720, border: 14 }
const PHONE_MARGIN = 24
const REAL_PHONE_MAX_WIDTH = 480

export type StageLayout = Size & { pageWidth: number; zoom: number; border: number }

export function stageLayout(device: Device, available: Size, phoneLayoutWidth?: number): StageLayout {
  if (device === 'computer') {
    const pageWidth = Math.max(available.width, COMPUTER_MIN_WIDTH)
    return { ...available, pageWidth, zoom: available.width / pageWidth, border: 0 }
  }
  if (available.width <= REAL_PHONE_MAX_WIDTH) {
    const pageWidth = phoneLayoutWidth ?? available.width
    return { ...available, pageWidth, zoom: available.width / pageWidth, border: 0 }
  }
  const scale = Math.min(
    1,
    (available.height - PHONE_MARGIN) / (PHONE.height + PHONE.border * 2),
    (available.width - PHONE_MARGIN) / (PHONE.width + PHONE.border * 2),
  )
  const width = PHONE.width * scale
  const pageWidth = phoneLayoutWidth ?? PHONE.width
  return { width, height: PHONE.height * scale, pageWidth, zoom: width / pageWidth, border: PHONE.border * scale }
}
