import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { HomePage } from './HomePage'
import { reviews } from '@/entities/review'
import { services } from '@/entities/service'
import { navigation } from '@/shared/config'
import { LocaleProvider } from '@/shared/i18n'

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

  it('offers a call next to the request button in the hero', () => {
    render(<HomePage />)
    const hero = document.getElementById('top')!
    const [call, request] = within(hero).getAllByRole('link').filter((link) => link.closest('.hero__actions'))
    expect(call).toHaveAccessibleName('Позвонить')
    expect(call).toHaveAttribute('href', expect.stringMatching(/^tel:\+7\d{10}$/))
    expect(request).toHaveAccessibleName('Записаться на диагностику')
  })

  it('floats call (phones only), WhatsApp and Instagram buttons, top to bottom', () => {
    render(<HomePage />)
    const [call, ...links] = within(screen.getByRole('navigation', { name: 'Связаться с нами' })).getAllByRole('link')
    expect(call).toHaveAccessibleName('Позвонить')
    expect(call).toHaveAttribute('href', 'tel:+77057621666')
    expect(links.map((link) => link.getAttribute('aria-label'))).toEqual([
      'Написать в WhatsApp',
      'Мы в Instagram',
    ])
    expect(links[0]).toHaveAttribute('href', 'https://wa.me/77057621666')
    expect(links[1]).toHaveAttribute('href', 'https://www.instagram.com/expertcenter_dyson/')
    for (const link of links) expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('keeps only the copyright line in the footer', () => {
    const { container } = render(<HomePage />)
    const footer = container.querySelector('footer')!
    expect(footer.textContent).toBe(`© ${new Date().getFullYear()} Expert Center. Все права защищены.`)
    expect(within(footer).queryAllByRole('link')).toHaveLength(0)
    expect(within(footer).queryAllByRole('button')).toHaveLength(0)
  })

  it('closes the mobile menu on a click outside it, not inside', async () => {
    render(<HomePage />)
    const burger = screen.getByRole('button', { name: 'Открыть меню' })
    await userEvent.click(burger)
    const menu = screen.getByRole('navigation', { name: 'Мобильное меню' })
    await userEvent.pointer({ keys: '[MouseLeft]', target: menu })
    expect(burger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(screen.getByRole('heading', { level: 1 }))
    expect(burger).toHaveAttribute('aria-expanded', 'false')
    // the burger itself still toggles
    await userEvent.click(burger)
    expect(burger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(burger)
    expect(burger).toHaveAttribute('aria-expanded', 'false')
  })

  it('shows all services and brands', () => {
    render(<HomePage />)
    for (const service of services) expect(screen.getByRole('heading', { name: service.title.ru })).toBeInTheDocument()
    for (const brand of ['Samsung', 'Dyson', 'LG', 'Bosch']) expect(screen.getByRole('img', { name: brand })).toBeInTheDocument()
  })

  it('keeps typed text and avoids focusing the form when a service card is clicked', async () => {
    render(<HomePage />)
    const problem = screen.getByLabelText('Что случилось с техникой?')
    await userEvent.type(problem, 'Не включается')
    await userEvent.click(screen.getByRole('button', { name: 'Подробнее: Пылесосы' }))
    expect(problem).toHaveValue('Не включается')
    expect(problem).not.toHaveFocus()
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

  it('links to 2gis directly below the address', () => {
    render(<HomePage />)
    const mapLink = screen.getByRole('link', { name: 'Открыть карту в 2gis' })
    expect(mapLink).toHaveAttribute('href', 'https://2gis.kz/shymkent/firm/70000001120127084')
    expect(screen.getByText('г. Шымкент, мкр-н Күншығыс, 45').nextElementSibling).toContainElement(mapLink)
  })

  it('links the 2GIS card and socials to external pages safely', () => {
    render(<HomePage />)
    const twoGis = screen.getByRole('link', { name: 'Открыть карту в 2gis' })
    expect(twoGis).toHaveAttribute('href', expect.stringContaining('2gis.kz'))
    expect(twoGis).toHaveAttribute('rel', 'noopener noreferrer')
    for (const link of screen.getAllByRole('link', { name: 'WhatsApp' })) expect(link).toHaveAttribute('href', expect.stringContaining('wa.me'))
  })

  it('shows a single map with the 2GIS map constructor widget', () => {
    const { container } = render(<HomePage />)
    const twoGis = screen.getByTitle('Карта Expert Center в 2ГИС')
    expect(container.querySelectorAll('#contacts iframe')).toHaveLength(1)
    const url = new URL(twoGis.getAttribute('src')!)
    expect(url.origin + url.pathname).toBe('https://platform.2gis.com/api/map-constructor/widget')
    expect(url.searchParams.get('id')).toBe('9e848c56-425c-4de6-821b-122ec123a305')
  })
})

describe('HomePage language versions', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/')
    document.documentElement.lang = 'ru'
  })

  const renderSite = () =>
    render(
      <LocaleProvider>
        <HomePage />
      </LocaleProvider>,
    )

  it('switches to Kazakh in place and back', async () => {
    renderSite()
    const switcher = screen.getByRole('navigation', { name: 'Язык сайта' })
    expect(within(switcher).getByRole('link', { name: 'Русский' })).toHaveAttribute('aria-current', 'true')

    await userEvent.click(within(switcher).getByRole('link', { name: 'Қазақша' }))
    expect(window.location.pathname).toBe('/kz/')
    expect(document.documentElement.lang).toBe('kk')
    expect(document.title).toBe('Expert Center — тұрмыстық техниканы жөндеу')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Тұрмыстық техниканыжөндеу')
    expect(screen.getByRole('navigation', { name: 'Негізгі мәзір' })).toHaveTextContent('Қызметтер')
    expect(screen.getByRole('button', { name: 'Толығырақ: Шаңсорғыштар' })).toBeInTheDocument()
    for (const call of screen.getAllByRole('link', { name: 'Қоңырау шалу' })) {
      expect(call).toHaveAttribute('href', expect.stringMatching(/^tel:/))
    }

    await userEvent.click(screen.getByRole('link', { name: 'Русский' }))
    expect(window.location.pathname).toBe('/')
    expect(document.documentElement.lang).toBe('ru')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ремонт бытовойтехники')
  })

  it('opens the Kazakh version at /kz/ and follows the browser history', async () => {
    window.history.replaceState(null, '', '/kz/')
    renderSite()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Тұрмыстық техниканы')

    window.history.pushState(null, '', '/')
    window.dispatchEvent(new PopStateEvent('popstate'))
    expect(await screen.findByRole('heading', { name: 'Что мы ремонтируем' })).toBeInTheDocument()
  })

  it('has every visible text in Kazakh on the Kazakh version', () => {
    window.history.replaceState(null, '', '/kz/')
    const { container } = renderSite()
    // Common Russian words must not appear outside names of people.
    const text = [...container.querySelectorAll('h1, h2, h3, p, a, button, label, summary')]
      .filter((el) => !el.closest('.review__name, .review__avatar'))
      .map((el) => el.textContent)
      .join(' ')
    expect(text).not.toMatch(/(^|[\s(«])(и|в|с|на|по|для|что|мы|ремонт\S*|заявк\S*)(?=[\s,.!?:»]|$)/i)
  })
})
