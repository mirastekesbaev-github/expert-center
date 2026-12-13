import { fireEvent, render, screen } from '@testing-library/react'
import { LocaleInPlaceProvider, type Locale } from '@/shared/i18n'
import { describe, expect, it } from 'vitest'
import type { ErrorCode } from '../model/texts'
import { ErrorPage } from './ErrorPage'

const renderPage = (code: ErrorCode, locale: Locale) =>
  render(
    <LocaleInPlaceProvider initial={locale}>
      <ErrorPage code={code} />
    </LocaleInPlaceProvider>,
  )

describe('ErrorPage', () => {
  it('404 in Russian leads back to the Russian home page', () => {
    renderPage(404, 'ru')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Страница не найдена')
    expect(screen.getByRole('link', { name: /На главную/ })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: /Позвонить/ })).toHaveAttribute('href', expect.stringMatching(/^tel:/))
  })

  it('500 in Kazakh leads back to the Kazakh home page', () => {
    renderPage(500, 'kk')
    expect(screen.getByText('500')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Бірдеңе дұрыс болмады')
    expect(screen.getByRole('link', { name: /Басты бетке/ })).toHaveAttribute('href', '/kz/')
  })

  it('the switcher swaps the language in place, the address stays', () => {
    window.history.replaceState(null, '', '/some/missing/page')
    renderPage(404, 'ru')
    fireEvent.click(screen.getByRole('link', { name: 'Қазақша' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Бет табылмады')
    expect(screen.getByRole('link', { name: /Басты бетке/ })).toHaveAttribute('href', '/kz/')
    expect(document.documentElement.lang).toBe('kk')
    expect(document.title).toBe('404 — Бет табылмады | Expert Center')
    expect(window.location.pathname).toBe('/some/missing/page')
  })
})

describe('ErrorPage «soon»', () => {
  it('says the site is being built and offers a call and WhatsApp', () => {
    renderPage('soon', 'ru')
    expect(screen.getByText('Скоро открытие')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Сайт в разработке')
    expect(screen.getByRole('link', { name: /Позвонить/ })).toHaveAttribute('href', expect.stringMatching(/^tel:/))
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\//))
    expect(document.title).toBe('Expert Center — Сайт в разработке')
  })

  it('switches to Kazakh in place', () => {
    renderPage('soon', 'ru')
    fireEvent.click(screen.getByRole('link', { name: 'Қазақша' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Сайт әзірленуде')
    expect(screen.getByText('Жақында ашылады')).toBeInTheDocument()
  })
})
