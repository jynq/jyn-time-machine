import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { formatPrice, PRODUCTS } from './bakery/bakery'
import { ERAS } from './eras/eras'
import { LanguageProvider } from './i18n/LanguageProvider'
import { pl } from './locales/pl'

const renderApp = () =>
  render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )

const setBrowserLanguage = (language: string) => vi.spyOn(navigator, 'language', 'get').mockReturnValue(language)

beforeEach(() => {
  setBrowserLanguage('pl-PL')
})
afterEach(() => {
  vi.restoreAllMocks()
})

describe('language', () => {
  it('follows the browser on the first visit', () => {
    setBrowserLanguage('de-DE')
    renderApp()
    expect(screen.getByRole('heading', { name: 'Website time machine' })).toBeVisible()
    expect(document.documentElement).toHaveAttribute('lang', 'en')
  })

  it('switches the texts and remembers the choice', async () => {
    const { unmount } = renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(document.title).toBe('Website time machine')
    unmount()
    renderApp()
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('theme', () => {
  it('switches both ways and remembers the choice', async () => {
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'Włącz ciemny motyw' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(localStorage.getItem('jyn-theme')).toBe('dark')
    await userEvent.click(screen.getByRole('button', { name: 'Włącz jasny motyw' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  })
})

describe('time travel', () => {
  const bakery = () => within(screen.getByRole('region', { name: 'Strona piekarni' }))
  const lever = () => screen.getByRole('slider', { name: 'Rok strony' })

  it('keeps the offer, prices and hours the same in every era', () => {
    renderApp()
    for (const [index, era] of ERAS.entries()) {
      fireEvent.change(lever(), { target: { value: String(index) } })
      expect(lever()).toHaveAttribute('aria-valuetext', era.label(pl))
      for (const { id, price } of PRODUCTS) {
        const product = bakery().getByText(pl.bakery.products[id]).parentElement
        expect(product).toHaveTextContent(formatPrice(price))
      }
      expect(bakery().getByText('6:00–18:00')).toBeInTheDocument()
      expect(bakery().getByText(pl.bakery.headline)).toBeInTheDocument()
    }
  })

  it('switches between the computer and the phone', async () => {
    renderApp()
    expect(screen.getByRole('button', { name: 'Komputer' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(screen.getByRole('button', { name: 'Telefon' }))
    expect(screen.getByRole('button', { name: 'Telefon' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('lets the visitor stop the moving picture', async () => {
    renderApp()
    await userEvent.click(bakery().getByRole('button', { name: 'Zatrzymaj obrazek' }))
    expect(bakery().getByRole('button', { name: 'Uruchom obrazek' })).toBeInTheDocument()
  })

  const travelTo = (id: string) =>
    fireEvent.change(lever(), { target: { value: String(ERAS.findIndex((era) => era.id === id)) } })

  it('lets the visitor skip the 2008 intro and shows it once per visit', async () => {
    renderApp()
    travelTo('2008')
    await userEvent.click(bakery().getByRole('button', { name: /Pomiń intro/ }))
    expect(bakery().getByRole('button', { name: 'Powtórz intro' })).toHaveFocus()
    travelTo('1998')
    travelTo('2008')
    expect(bakery().queryByRole('button', { name: /Pomiń intro/ })).not.toBeInTheDocument()
    await userEvent.click(bakery().getByRole('button', { name: 'Powtórz intro' }))
    expect(bakery().getByRole('button', { name: /Pomiń intro/ })).toBeInTheDocument()
  })

  it('leaves out the intro and the self-turning carousel when motion is reduced', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query) => ({ matches: query.includes('reduced-motion') }) as MediaQueryList,
    )
    renderApp()
    travelTo('2008')
    expect(bakery().queryByRole('button', { name: /Pomiń intro/ })).not.toBeInTheDocument()
    travelTo('2013')
    expect(bakery().getByRole('button', { name: 'Uruchom karuzelę' })).toBeInTheDocument()
  })

  it('turns the carousel by itself until it is paused', () => {
    vi.useFakeTimers()
    renderApp()
    travelTo('2013')
    act(() => vi.advanceTimersByTime(5000))
    expect(bakery().getByRole('heading', { level: 2, name: pl.bakery.facts[0] })).toBeInTheDocument()
    fireEvent.click(bakery().getByRole('button', { name: 'Zatrzymaj karuzelę' }))
    act(() => vi.advanceTimersByTime(20000))
    expect(bakery().getByRole('heading', { level: 2, name: pl.bakery.facts[0] })).toBeInTheDocument()
    vi.useRealTimers()
  })
})

describe('notes', () => {
  const notes = () => within(screen.getByRole('region', { name: 'Co się zmieniło?' }))

  it('points at the described part of the page', async () => {
    renderApp()
    await userEvent.click(notes().getByRole('button', { name: 'Księga gości' }))
    expect(notes().getByText(pl.notes['1998'][2]!.text)).toBeInTheDocument()
    expect(document.querySelector('[data-highlight]')).toHaveTextContent('Zosia')
  })

  it('finds a part of the page for every note', async () => {
    renderApp()
    for (const [index, era] of ERAS.entries()) {
      fireEvent.change(screen.getByRole('slider'), { target: { value: String(index) } })
      expect(document.querySelector('[data-highlight]')).not.toBeInTheDocument()
      for (const { title, spot } of pl.notes[era.id]) {
        await userEvent.click(notes().getByRole('button', { name: title }))
        expect(document.querySelector('[data-highlight]')).toHaveAttribute('data-spot', spot)
      }
    }
  })

  it('starts with the phone note in the phone view', async () => {
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'Telefon' }))
    expect(notes().getByText(pl.phoneNotes['1998'])).toBeInTheDocument()
  })
})

describe('quiz', () => {
  it('leads through five questions to a result with a contact link', async () => {
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: pl.quiz.open }))
    for (const { question, answers } of pl.quiz.questions) {
      expect(screen.getByRole('heading', { name: question })).toHaveFocus()
      await userEvent.click(screen.getByRole('button', { name: answers[0] }))
    }
    expect(screen.getByRole('heading', { name: pl.quiz.results['1998'].title })).toHaveFocus()
    expect(screen.getByRole('link', { name: pl.quiz.contact })).toHaveAttribute('href', pl.quiz.contactUrl)
    await userEvent.click(screen.getByRole('button', { name: pl.quiz.again }))
    expect(screen.getByRole('heading', { name: pl.quiz.questions[0]!.question })).toBeInTheDocument()
  })
})
