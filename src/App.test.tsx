import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { LanguageProvider } from './i18n/LanguageProvider'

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
