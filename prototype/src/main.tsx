import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { ERAS, TEXTS, type Device, type Era, type Language } from './content'
import type { Session } from './session'
import { VariantA } from './shells/VariantA'
import { VariantB } from './shells/VariantB'
import { VariantC } from './shells/VariantC'
import './style.scss'
import { Switcher } from './Switcher'

const NAMES: Record<Language, Record<string, string>> = {
  pl: { A: 'Okno', B: 'Wehikuł', C: 'Pełny ekran' },
  en: { A: 'Window', B: 'Machine', C: 'Full screen' },
}
const LAYOUTS = { A: VariantA, B: VariantB, C: VariantC }
type Layout = keyof typeof LAYOUTS
const KEYS = Object.keys(LAYOUTS)
const query = new URLSearchParams(location.search)

function initialLayout(): Layout {
  const asked = query.get('variant') ?? location.hash.slice(1)
  return KEYS.includes(asked) ? (asked as Layout) : 'A'
}

function App() {
  const [layout, setLayout] = useState(initialLayout)
  const [era, setEraState] = useState<Era>(() =>
    ERAS.includes(query.get('era') as Era) ? (query.get('era') as Era) : '1998',
  )
  const [device, setDevice] = useState<Device>(() => (query.get('device') === 'phone' ? 'phone' : 'computer'))
  const [language, setLanguage] = useState<Language>(() => (query.get('language') === 'en' ? 'en' : 'pl'))
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [quiz, setQuiz] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const goTo = useRef<(spot: string) => void>(() => {})

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  const rebuild = (update: () => void) => {
    const element = stage.current
    if (!element || !('startViewTransition' in element) || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return update()
    const transition = (element as unknown as Document).startViewTransition(() => flushSync(update))
    transition.ready.catch(() => {})
  }

  const session: Session = {
    era,
    setEra: (next) => next !== era && rebuild(() => setEraState(next)),
    device,
    setDevice,
    language,
    setLanguage,
    dark,
    toggleTheme: () => {
      try {
        localStorage.setItem('jyn-theme', dark ? 'light' : 'dark')
      } catch {}
      setDark(!dark)
    },
    quiz,
    setQuiz,
    texts: TEXTS[language],
    stage,
    goTo,
  }
  const Shell = LAYOUTS[layout]
  return (
    <div className="prototype">
      <Shell session={session} />
      {import.meta.env.MODE !== 'production' && (
        <Switcher
          keys={KEYS}
          names={NAMES[language]}
          current={layout}
          go={(key) => {
            try {
              history.replaceState(null, '', `#${key}`)
            } catch {}
            setQuiz(false)
            setLayout(key as Layout)
          }}
        />
      )}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
