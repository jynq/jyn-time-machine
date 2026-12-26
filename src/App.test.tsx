import { fireEvent, render, screen, within } from '@testing-library/react'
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
      expect(bakery().getByRole('heading', { name: pl.bakery.headline })).toBeInTheDocument()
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
})
