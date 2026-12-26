export const PRODUCTS = [
  { id: 'rye', price: 9 },
  { id: 'butter', price: 3 },
  { id: 'cheese', price: 6 },
  { id: 'poppy', price: 7 },
  { id: 'challah', price: 12 },
  { id: 'cheesecake', price: 14 },
] as const

export type ProductId = (typeof PRODUCTS)[number]['id']

type OpeningHours = { id: 'weekdays' | 'saturday' | 'sunday'; opens?: number; closes?: number }

export const HOURS: OpeningHours[] = [
  { id: 'weekdays', opens: 6, closes: 18 },
  { id: 'saturday', opens: 6, closes: 14 },
  { id: 'sunday' },
]

export const CONTACT = {
  address: 'ul. Młyńska 4',
  phone: '000 001 987',
  email: 'chleb@podklosem.example',
}

export const formatPrice = (price: number) => `${price} zł`

export const formatHours = ({ opens, closes }: OpeningHours) =>
  opens === undefined || closes === undefined ? null : `${opens}:00–${closes}:00`

const warsawTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Warsaw',
  weekday: 'short',
  hour: '2-digit',
  hourCycle: 'h23',
})

export function isOpen(date: Date) {
  const parts = Object.fromEntries(warsawTime.formatToParts(date).map(({ type, value }) => [type, value]))
  const hour = Number(parts.hour)
  const day = parts.weekday === 'Sat' ? 'saturday' : parts.weekday === 'Sun' ? 'sunday' : 'weekdays'
  const { opens, closes } = HOURS.find(({ id }) => id === day)!
  return opens !== undefined && closes !== undefined && hour >= opens && hour < closes
}
