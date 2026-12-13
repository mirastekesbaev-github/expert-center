import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { HomePage } from './HomePage'
import { reviews } from '@/entities/review'
import { services } from '@/entities/service'
import { navigation } from '@/shared/config'

const faq = [
  { question: 'Что нужно сообщить при обращении?', answer: /Бренд и модель техники/ },
  { question: 'Когда будет известна стоимость ремонта?', answer: /После диагностики/ },
]

describe('HomePage', () => {
  it('renders every section the menu links to', () => {
    const { container } = render(<HomePage />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ремонт бытовойтехники')
    for (const item of navigation) expect(container.querySelector(`#${item.id}`)).not.toBeNull()
    const menu = screen.getByRole('navigation', { name: 'Основное меню' })
    expect(within(menu).getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual(
      navigation.map((item) => `#${item.id}`),
    )
  })

  it('shows all services and brands', () => {
    render(<HomePage />)
    for (const service of services) expect(screen.getByRole('heading', { name: service.title })).toBeInTheDocument()
    for (const brand of ['Samsung', 'Dyson', 'LG', 'Bosch']) expect(screen.getByRole('img', { name: brand })).toBeInTheDocument()
  })

  it('fills the form when a service card is picked', async () => {
    render(<HomePage />)
    await userEvent.click(screen.getByRole('button', { name: 'Подробнее: Пылесосы' }))
    expect(screen.getByLabelText('Что случилось с техникой?')).toHaveValue('Пылесосы: ')
  })

  it('opens one FAQ answer at a time', async () => {
    render(<HomePage />)
    const first = screen.getByRole('button', { name: faq[0].question })
    const second = screen.getByRole('button', { name: faq[1].question })
    expect(first).toHaveAttribute('aria-expanded', 'false')
    const panel = (index: number) => document.getElementById(screen.getByRole('button', { name: faq[index].question }).getAttribute('aria-controls')!)!
    expect(panel(0)).toHaveAttribute('aria-hidden', 'true')
    expect(panel(0)).toHaveAttribute('inert')

    await userEvent.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(panel(0)).toHaveAttribute('aria-hidden', 'false')
    expect(panel(0)).not.toHaveAttribute('inert')
    expect(panel(0)).toHaveTextContent(faq[0].answer)

    await userEvent.click(second)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(panel(0)).toHaveAttribute('inert')
    expect(panel(1)).toHaveAttribute('aria-hidden', 'false')
  })

  it('rotates reviews with the arrows', async () => {
    const { container } = render(<HomePage />)
    const firstName = () => container.querySelector('.review[data-position="0"] .review__name')?.textContent
    expect(firstName()).toBe(reviews[0].name)
    await userEvent.click(screen.getByRole('button', { name: 'Следующий отзыв' }))
    expect(firstName()).toBe(reviews[1].name)
    await userEvent.click(screen.getByRole('button', { name: 'Предыдущий отзыв' }))
    await userEvent.click(screen.getByRole('button', { name: 'Предыдущий отзыв' }))
    expect(firstName()).toBe(reviews[reviews.length - 1].name)
  })

  it('toggles the mobile menu and closes it on Escape', async () => {
    render(<HomePage />)
    const burger = screen.getByRole('button', { name: 'Открыть меню' })
    await userEvent.click(burger)
    expect(burger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: 'Мобильное меню' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Открыть меню' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('links the 2GIS card and socials to external pages safely', () => {
    render(<HomePage />)
    const twoGis = screen.getByRole('link', { name: /Открыть в 2ГИС/ })
    expect(twoGis).toHaveAttribute('href', expect.stringContaining('2gis.kz'))
    expect(twoGis).toHaveAttribute('rel', 'noopener noreferrer')
    for (const link of screen.getAllByRole('link', { name: 'WhatsApp' })) expect(link).toHaveAttribute('href', expect.stringContaining('wa.me'))
  })
})
