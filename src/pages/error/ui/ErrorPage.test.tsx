import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ErrorPage } from './ErrorPage'

describe('ErrorPage', () => {
  it('404 in Russian leads back to the Russian home page', () => {
    render(<ErrorPage code={404} locale="ru" />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Страница не найдена')
    expect(screen.getByRole('link', { name: /На главную/ })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: /Позвонить/ })).toHaveAttribute('href', expect.stringMatching(/^tel:/))
  })

  it('500 in Kazakh leads back to the Kazakh home page', () => {
    render(<ErrorPage code={500} locale="kk" />)
    expect(screen.getByText('500')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Бірдеңе дұрыс болмады')
    expect(screen.getByRole('link', { name: /Басты бетке/ })).toHaveAttribute('href', '/kz/')
  })
})
