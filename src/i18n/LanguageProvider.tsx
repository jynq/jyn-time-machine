import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { initialLanguage, LanguageContext, LOCALES, saveLanguage, type Language } from './language'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const texts = LOCALES[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = texts.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', texts.lead)
  }, [language, texts])

  const state = useMemo(
    () => ({
      language,
      texts,
      setLanguage: (next: Language) => {
        saveLanguage(next)
        setLanguage(next)
      },
    }),
    [language, texts],
  )

  return <LanguageContext value={state}>{children}</LanguageContext>
}
