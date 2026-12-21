import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page, context }) => {
  // Tests never leave the site: external pages are answered locally.
  await context.route(/^https:\/\/(wa\.me|api\.whatsapp\.com|2gis\.kz|platform\.2gis\.com|www\.instagram\.com)\//, (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: '<title>external</title>' }),
  )
  await page.goto('/')
})

test('shows the hero and has no console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  await page.reload()
  await expect(page).toHaveTitle(/Expert Center/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Ремонт бытовой\s*техники/)
  await expect(page.getByRole('link', { name: 'Записаться на диагностику' })).toBeVisible()
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForLoadState('networkidle')
  expect(errors).toEqual([])
})

test('loads every image', async ({ page }) => {
  // Reviews that do not fit the layout are hidden and never load (lazy images).
  for (const image of await page.locator('img:visible').all()) {
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  }
})

test('does not scroll sideways', async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('menu links scroll to their sections', async ({ page, isMobile }, testInfo) => {
  const compact = isMobile || testInfo.project.name === 'tablet'
  if (compact) await page.getByRole('button', { name: 'Открыть меню' }).click()
  const menu = page.getByRole('navigation', { name: compact ? 'Мобильное меню' : 'Основное меню' })
  await menu.getByRole('link', { name: 'Контакты' }).click()
  await expect(page.getByRole('heading', { name: 'Как нас найти' })).toBeInViewport()
  if (compact) await expect(menu).toBeHidden()
})

test('the whole service card is clickable', async ({ page }) => {
  const card = page.locator('.service-card').filter({ hasText: 'Пылесосы' })
  await card.scrollIntoViewIfNeeded()
  await expect(card).toHaveCSS('cursor', 'pointer')
  // a click on the photo, not on the "Подробнее" button
  await card.click({ position: { x: 40, y: 60 } })
  const problem = page.getByLabel('Что случилось с техникой?')
  await expect(problem).toBeInViewport()
  await expect(problem).toHaveValue('')
  await expect(problem).not.toBeFocused()
})

test('a service card scrolls back to the form without changing its contents or focusing it', async ({ page }) => {
  const problem = page.getByLabel('Что случилось с техникой?')
  await problem.fill('Не включается')
  await page.getByRole('button', { name: 'Подробнее: Кухонная техника' }).click()
  await expect(problem).toBeInViewport()
  await expect(problem).toHaveValue('Не включается')
  await expect(problem).not.toBeFocused()
})

test('request form validates the name and phone and submits the repair request', async ({ page }) => {
  await page.route('**/request.php', (route) => route.fulfill({ status: 204 }))
  const form = page.getByRole('form', { name: 'Заявка на диагностику' })
  await form.getByRole('button', { name: 'Отправить заявку' }).click()
  const nameError = form.getByText('Укажите, как к вам обращаться')
  await expect(nameError).toBeVisible()
  await expect(form.getByText('Укажите номер телефона')).toBeVisible()
  // the message slides in and fades in
  await expect(nameError).toHaveCSS('animation-name', 'field-error-in')
  await expect(nameError).toHaveCSS('opacity', '1')

  await form.getByLabel('Имя').fill('А')
  await form.getByRole('button', { name: 'Отправить заявку' }).click()
  await expect(form.getByText(/минимум 2 буквы/)).toBeVisible()

  await form.getByLabel('Имя').fill('Айгерим')
  await form.getByLabel('Телефон').pressSequentially('7011234567')
  await expect(form.getByLabel('Телефон')).toHaveValue('+7 (701) 123-45-67')
  await form.getByLabel('Что случилось с техникой?').fill('Фен не включается')

  const requestPromise = page.waitForRequest((request) => new URL(request.url()).pathname === '/request.php')
  await form.getByRole('button', { name: 'Отправить заявку' }).click()
  const request = await requestPromise
  expect(request.method()).toBe('POST')
  expect(request.postDataJSON()).toEqual({
    name: 'Айгерим', phone: '+77011234567', problem: 'Фен не включается', locale: 'ru',
  })
  await expect(page.getByText('Заявка отправлена')).toBeVisible()
})

test('FAQ answers expand and collapse smoothly', async ({ page }) => {
  const question = page.getByRole('button', { name: 'Сколько займёт ремонт?' })
  const panel = page.locator(`[id="${await question.getAttribute('aria-controls')}"]`)
  const height = () => panel.evaluate((el) => el.getBoundingClientRect().height)
  await question.scrollIntoViewIfNeeded()
  expect(await height()).toBe(0)

  await question.click()
  const midway = await height()
  await expect(page.getByText(/от одного до трёх дней/)).toBeVisible()
  await expect.poll(height).toBeGreaterThan(40)
  const opened = await height()
  expect(midway).toBeLessThan(opened)

  await question.click()
  await expect(page.getByText(/от одного до трёх дней/)).toBeHidden()
  await expect.poll(height).toBe(0)
})

test('reviews carousel moves forward and back', async ({ page }) => {
  const first = page.locator('.review[data-position="0"] .review__name')
  await expect(first).toHaveText('Айгерим К.')
  await page.getByRole('button', { name: 'Следующий отзыв' }).click()
  await expect(first).toHaveText('Данияр М.')
  await page.getByRole('button', { name: 'Предыдущий отзыв' }).click()
  await expect(first).toHaveText('Айгерим К.')
})

test('reviews slide smoothly to the side of the click', async ({ page }) => {
  await page.locator('#reviews').scrollIntoViewIfNeeded()
  const slide = () =>
    page.evaluate(() => {
      const card = document.querySelector<HTMLElement>('.review[data-position="0"]')!
      const animation = card.getAnimations()[0]
      animation?.pause()
      const shift = new DOMMatrix(getComputedStyle(card).transform).m41
      animation?.play()
      return { running: Boolean(animation), shift, ghosts: document.querySelectorAll('.review--leaving').length }
    })

  // "next": the row comes from the right, the first card leaves to the left
  await page.getByRole('button', { name: 'Следующий отзыв' }).click()
  const next = await slide()
  expect(next.running).toBe(true)
  expect(next.shift).toBeGreaterThan(0)
  expect(next.ghosts).toBe(1)
  await expect(page.locator('.review--leaving')).toHaveCount(0)

  // "previous": the row comes from the left
  await page.getByRole('button', { name: 'Предыдущий отзыв' }).click()
  const previous = await slide()
  expect(previous.running).toBe(true)
  expect(previous.shift).toBeLessThan(0)
})

test('shows as many reviews as the layout fits', async ({ page }, testInfo) => {
  const expected = { desktop: 3, tablet: 2, mobile: 1 }[testInfo.project.name] ?? 3
  await page.locator('#reviews').scrollIntoViewIfNeeded()
  await expect(page.locator('.review:visible')).toHaveCount(expected)
})

test('2GIS button opens the 2GIS page in a new tab', async ({ page }) => {
  const link = page.getByRole('link', { name: 'Открыть карту в 2gis' })
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('href', /^https:\/\/2gis\.kz\//)
})

test('sections appear while scrolling down', async ({ page }) => {
  const card = page.locator('.advantages__grid li').first()
  await expect(card).not.toHaveClass(/is-revealed/)
  await expect(card).toHaveCSS('opacity', '0')
  await card.scrollIntoViewIfNeeded()
  await expect(card).toHaveClass(/is-revealed/)
  await expect(card).toHaveCSS('opacity', '1')
})

test('reduced motion shows everything at once', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page.locator('html')).not.toHaveClass(/reveal-ready|lenis/)
  await expect(page.locator('.advantages__grid li').first()).toHaveCSS('opacity', '1')
  await context.close()
})

test('page scrolls smoothly with Lenis', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Lenis leaves touch scrolling to the browser')
  await expect(page.locator('html')).toHaveClass(/lenis/)
})

// Every menu jump leaves the same gap above the section's content as
// «О центре» has (its top padding equals --anchor-gap).
for (const [id, label] of [
  ['services', 'Услуги'],
  ['brands', 'Бренды'],
  ['about', 'О центре'],
  ['process', 'Процесс'],
  ['contacts', 'Контакты'],
] as const) {
  test(`menu link «${label}» leaves the same gap above the content as «О центре»`, async ({ page, isMobile }, testInfo) => {
    const compact = isMobile || testInfo.project.name === 'tablet'
    if (compact) await page.getByRole('button', { name: 'Открыть меню' }).click()
    const menu = page.getByRole('navigation', { name: compact ? 'Мобильное меню' : 'Основное меню' })
    await menu.getByRole('link', { name: label, exact: true }).click()
    const miss = () =>
      page.locator(`#${id}`).evaluate((el) => {
        const root = getComputedStyle(document.documentElement)
        // plus the room under the sticky header, where there is one
        const gap = parseFloat(root.getPropertyValue('--anchor-gap')) + (parseFloat(root.getPropertyValue('--header-space')) || 0)
        const contentTop = el.getBoundingClientRect().top + parseFloat(getComputedStyle(el).paddingTop)
        // The last section may not reach that spot: then the page is scrolled to its very end.
        const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1
        if (atEnd && contentTop > gap) return 0
        return Math.round(Math.abs(contentTop - gap))
      })
    await expect.poll(miss, { timeout: 4000 }).toBeLessThanOrEqual(1)
    // and it stays there once the smooth scroll has settled
    await page.waitForTimeout(600)
    expect(await miss()).toBeLessThanOrEqual(1)
  })
}

test('social buttons float in the bottom-right corner while scrolling', async ({ page, isMobile }) => {
  const group = page.getByRole('navigation', { name: 'Связаться с нами' })
  const links = group.getByRole('link')
  // on phones a call button sits on top of them
  const linkCount = isMobile ? 3 : 2
  await expect(links).toHaveCount(linkCount)
  await expect(links.first()).toHaveAccessibleName(isMobile ? 'Позвонить' : 'Написать в WhatsApp')
  const viewport = page.viewportSize()!
  const check = async () => {
    const boxes = await Promise.all([...Array(linkCount).keys()].map(async (i) => (await links.nth(i).boundingBox())!))
    // stacked top to bottom: (call,) WhatsApp, Instagram
    for (let i = 1; i < boxes.length; i++) expect(boxes[i - 1].y).toBeLessThan(boxes[i].y)
    // the group sits in the corner (plus the scrollbar on desktop)
    const capsule = (await group.boundingBox())!
    expect(viewport.width - (capsule.x + capsule.width)).toBeLessThanOrEqual(45)
    expect(viewport.height - (capsule.y + capsule.height)).toBeLessThanOrEqual(30)
  }
  await expect(links.first()).toBeVisible()
  await page.waitForTimeout(1200)
  await check()
  await page.mouse.wheel(0, 3000)
  await page.waitForTimeout(1200)
  await check()
})

test('social buttons know whether they float over the hero or a light section', async ({ page }) => {
  const whatsapp = page.getByRole('link', { name: 'Написать в WhatsApp' })
  const surface = () => whatsapp.getAttribute('data-surface')
  // Put the hero under the button, then a light section, then the hero again.
  // (On a tall screen the hero may end above the buttons even at the top.)
  const heroUnderButton = () =>
    page.evaluate(() => {
      window.scrollTo(0, 0)
      const hero = document.getElementById('top')!.getBoundingClientRect()
      const button = document.querySelector('.floating-socials__link--whatsapp')!.getBoundingClientRect()
      const reachable = hero.bottom > button.top + button.height / 2
      if (reachable) window.scrollBy(0, hero.bottom - (button.top + button.height / 2) - 60)
      return reachable
    })
  const overHero = (await heroUnderButton()) ? 'dark' : 'light'
  await expect.poll(surface).toBe(overHero)
  await page.locator('#about').scrollIntoViewIfNeeded()
  await expect.poll(surface).toBe('light')
  await heroUnderButton()
  await expect.poll(surface, { timeout: 4000 }).toBe(overHero)
})

test('in the "about" section the text comes before the picture when stacked', async ({ page }) => {
  for (const row of ['.about__row--terms', '.about__row--check']) {
    const text = page.locator(`${row} .about__text`)
    const picture = page.locator(`${row} > :not(.about__text)`)
    await text.scrollIntoViewIfNeeded()
    const [textBox, pictureBox] = [await text.boundingBox(), await picture.boundingBox()]
    const stacked = Math.abs(textBox!.x - pictureBox!.x) < 40
    if (stacked) expect(textBox!.y).toBeLessThan(pictureBox!.y)
  }
})

test('the header sticks as glass on every screen', async ({ page }, testInfo) => {
  const header = page.locator('.header')
  const compact = testInfo.project.name !== 'desktop'
  await expect(header).toHaveAttribute('data-scrolled', 'false')
  await page.evaluate(() => window.scrollTo(0, 300))
  await expect(header).toHaveAttribute('data-scrolled', 'true')
  await expect(header).toHaveAttribute('data-surface', 'dark')
  await page.locator('#about').scrollIntoViewIfNeeded()
  await expect(header).toHaveAttribute('data-surface', 'light')
  const box = await header.boundingBox()
  expect(box!.y).toBeGreaterThanOrEqual(0)
  expect(box!.y).toBeLessThanOrEqual(16)
  // the glass is the header's ::before layer; the header itself has no blur,
  // so the language switcher keeps its own blur while the glass fades
  const blur = (selector: string, pseudo?: string) =>
    page.evaluate(([s, p]) => getComputedStyle(document.querySelector(s!)!, p).backdropFilter, [selector, pseudo] as const)
  await expect.poll(() => blur('.header', '::before')).toMatch(/blur\(14px\)/)
  expect(await blur('.header')).toBe('none')
  expect(await blur('.lang-switch')).toMatch(/blur/)
  // the content under it stays clear: menu links land below the header
  if (compact) await page.getByRole('button', { name: 'Открыть меню' }).click()
  await page
    .getByRole('navigation', { name: compact ? 'Мобильное меню' : 'Основное меню' })
    .getByRole('link', { name: 'Процесс', exact: true })
    .click()
  await expect
    .poll(() => page.locator('#process h2').evaluate((el) => el.getBoundingClientRect().top))
    .toBeGreaterThan(box!.y + box!.height)
})

test('the mobile menu opens and closes with an animation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'desktop', 'no burger on wide screens')
  const menu = page.locator('#mobile-menu')
  const nav = page.getByRole('navigation', { name: 'Мобильное меню' })
  const burger = page.locator('.header__burger')
  await expect(menu).toBeHidden()

  await burger.click()
  await expect(nav).toBeVisible()
  await expect(menu).toHaveCSS('opacity', '1')
  await expect(menu).toHaveCSS('border-top-left-radius', '32px')
  await expect(menu).toHaveCSS('backdrop-filter', /blur/)
  // hours and socials below the list
  await expect(page.locator('.mobile-menu__hours')).toContainText('Пн–пт 09:00–18:00')
  await expect(page.locator('.mobile-menu__hours')).toContainText('сб–вс — выходные')
  const socials = page.locator('.mobile-menu__socials')
  await expect(socials.getByRole('link')).toHaveCount(2)
  await expect(socials.getByRole('link', { name: 'WhatsApp', exact: true })).toBeVisible()
  await expect(socials.getByRole('link', { name: 'Instagram', exact: true })).toBeVisible()
  // the last row arrives after the first ones
  await expect(nav.getByRole('link', { name: 'Контакты', exact: true })).toHaveCSS('opacity', '1')

  // closing fades it out first, then hides it
  await burger.click()
  const opacity = Number(await menu.evaluate((el) => getComputedStyle(el).opacity))
  expect(opacity).toBeGreaterThan(0)
  await expect(menu).toBeHidden()
  // and its links are out of reach for the keyboard and screen readers
  expect(await menu.evaluate((el) => (el as HTMLElement).inert)).toBe(true)
  await expect(nav).toHaveCount(0)
})

test('on phones the call button moves from the hero to the floating buttons', async ({ page, isMobile }) => {
  const hero = page.locator('.hero__actions')
  const cta = hero.getByRole('link', { name: 'Записаться на диагностику' })
  const floatingCall = page.getByRole('navigation', { name: 'Связаться с нами' }).getByRole('link', { name: 'Позвонить' })
  if (!isMobile) {
    await expect(hero.getByRole('link', { name: 'Позвонить' })).toBeVisible()
    await expect(floatingCall).toBeHidden()
    return
  }
  await expect(hero.getByRole('link', { name: 'Позвонить' })).toBeHidden()
  await expect(floatingCall).toHaveAttribute('href', /^tel:/)
  // the booking button stands alone in the middle
  const box = (await cta.boundingBox())!
  const width = page.viewportSize()!.width
  expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThanOrEqual(2)
})

test('a tap outside the mobile menu closes it', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'desktop', 'no burger on wide screens')
  await page.locator('.header__burger').click()
  const nav = page.getByRole('navigation', { name: 'Мобильное меню' })
  await expect(nav).toBeVisible()
  // inside the menu: stays open
  await page.locator('#mobile-menu').click({ position: { x: 8, y: 8 } })
  await expect(nav).toBeVisible()
  // below the menu, on the page: closes
  const viewport = page.viewportSize()!
  await page.mouse.click(40, viewport.height - 40)
  await expect(page.locator('#mobile-menu')).toBeHidden()
})

test('floating buttons fill on hover only where there is a real pointer', async ({ page }) => {
  const whatsapp = page.locator('.floating-socials__link--whatsapp')
  await expect(whatsapp).toBeVisible()
  const canHover = await page.evaluate(() => matchMedia('(hover: hover)').matches)
  const box = (await whatsapp.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  const fill = () => whatsapp.locator('.floating-socials__icon').evaluate((el) => getComputedStyle(el, '::after').opacity)
  // on touch screens a tap leaves no "stuck" brand fill behind
  await expect.poll(fill).toBe(canHover ? '1' : '0')
})

test('on phones the brand logos stand one per row, centered', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phones only')
  const logos = page.locator('.brands__list li')
  await logos.first().scrollIntoViewIfNeeded()
  const boxes = await Promise.all((await logos.all()).map(async (logo) => (await logo.locator('img').boundingBox())!))
  const middle = page.viewportSize()!.width / 2
  for (let i = 0; i < boxes.length; i++) {
    expect(Math.abs(boxes[i].x + boxes[i].width / 2 - middle)).toBeLessThanOrEqual(2)
    if (i) expect(boxes[i].y).toBeGreaterThan(boxes[i - 1].y + boxes[i - 1].height)
  }
})

test('the "ec" icons are linked and served', async ({ page, request }) => {
  const hrefs = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')),
  )
  expect(hrefs).toEqual(['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png'])
  for (const href of hrefs) {
    const response = await request.get(href!)
    expect(response.ok()).toBe(true)
    expect((await response.body()).length).toBeGreaterThan(100)
  }
})

for (const [code, title] of [[404, 'Страница не найдена'], [500, 'Что-то пошло не так']] as const) {
  test(`the ${code} page is styled and leads home`, async ({ page }) => {
    const response = await page.goto(`/${code}.html`)
    expect(response?.ok()).toBe(true)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
    await expect(page.locator('.error-page__code')).toHaveText(String(code))
    await expect(page).toHaveTitle(new RegExp(`^${code} — `))
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)
    // the language switcher swaps the text in place, the address stays
    await page.getByRole('link', { name: 'Қазақша' }).click()
    await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(title)
    await expect(page).toHaveURL(new RegExp(`/${code}\\.html$`))
    await page.getByRole('link', { name: 'Русский' }).click()
    await page.getByRole('link', { name: /На главную/ }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.locator('#services')).toBeAttached()
  })
}

test('the «soon» page says the site is being built, in both languages', async ({ page }) => {
  const response = await page.goto('/soon.html')
  expect(response?.ok()).toBe(true)
  await expect(page.locator('.error-page__badge')).toHaveText('Скоро открытие')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Сайт в разработке')
  await expect(page).toHaveTitle('Expert Center — Сайт в разработке')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  await expect(page.getByRole('link', { name: /Позвонить/ })).toHaveAttribute('href', /^tel:/)
  await expect(page.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', /^https:\/\/wa\.me\//)
  await page.getByRole('link', { name: 'Қазақша' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Сайт әзірленуде')
  await expect(page).toHaveURL(/\/soon\.html$/)
})

for (const code of ['404', '500', 'soon']) {
  test(`on the ${code} page the phone circle sits at the left edge of «Позвонить»`, async ({ page }) => {
    await page.goto(`/${code}.html`)
    const button = (await page.locator('.error-page__call').boundingBox())!
    const circle = (await page.locator('.error-page__call-icon').boundingBox())!
    expect(circle.x - button.x).toBeLessThanOrEqual(12)
  })

  test(`the ${code} page's top bar spans the same width as the site's header`, async ({ page }) => {
    await page.goto('/')
    const header = (await page.locator('.header').boundingBox())!
    await page.goto(`/${code}.html`)
    const top = (await page.locator('.error-page__top').boundingBox())!
    expect(Math.abs(top.x - header.x)).toBeLessThanOrEqual(1)
    expect(Math.abs(top.width - header.width)).toBeLessThanOrEqual(1)
  })
}
