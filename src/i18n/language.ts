import { createContext, useContext } from 'react'
import { en } from '../locales/en'
import { pl, type Texts } from '../locales/pl'

export const LOCALES = { pl, en } satisfies Record<string, Texts>
export type Language = keyof typeof LOCALES
export const LANGUAGES = Object.keys(LOCALES) as Language[]

const STORAGE_KEY = 'jyn-language'

const isLanguage = (value: string | null): value is Language => LANGUAGES.includes(value as Language)

export function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLanguage(saved)) return saved
  } catch {}
  return navigator.language.toLowerCase().startsWith('pl') ? 'pl' : 'en'
}

export function saveLanguage(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {}
}

type LanguageState = { language: Language; texts: Texts; setLanguage: (language: Language) => void }

export const LanguageContext = createContext<LanguageState | null>(null)

export function useLanguage(): LanguageState {
  const state = useContext(LanguageContext)
  if (!state) throw new Error('useLanguage needs a LanguageProvider')
  return state
}
