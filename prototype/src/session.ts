import type { RefObject } from 'react'
import type { Device, Era, Language, Texts } from './content'

export type Session = {
  era: Era
  setEra: (era: Era) => void
  device: Device
  setDevice: (device: Device) => void
  language: Language
  setLanguage: (language: Language) => void
  dark: boolean
  toggleTheme: () => void
  quiz: boolean
  setQuiz: (open: boolean) => void
  texts: Texts
  stage: RefObject<HTMLDivElement | null>
  goTo: RefObject<(spot: string) => void>
}
