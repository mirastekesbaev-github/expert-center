import { expect, test } from '@playwright/test'

const kazakhTitle = 'Expert Center — тұрмыстық техниканы жөндеу'

test('the switcher swaps the page to Kazakh in place and back', async ({ page }) => {
  await page.goto('/')
  await page.locator('#services').evaluate(() => window.scrollTo(0, 0))
  const switcher = page.getByRole('navigation', { name: 'Язык сайта' })
  await expect(switcher.getByRole('link', { name: 'Русский' })).toHaveAttribute('aria-current', 'true')

  await switcher.getByRole('link', { name: 'Қазақша' }).click()
  await expect(page).toHaveURL(/\/kz\/$/)
  await expect(page).toHaveTitle(kazakhTitle)
  await expect(page.locator('html')).toHaveAttribute('lang', 'kk')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Тұрмыстық техниканы\s*жөндеу/)
  await expect(page.getByRole('link', { name: 'Диагностикаға жазылу' })).toBeVisible()

  // The thumb glides under the chosen option.
  const thumb = page.locator('.lang-switch__thumb')
  const option = page.getByRole('link', { name: 'Қазақша' })
  await expect
    .poll(async () => {
      const [a, b] = [await thumb.boundingBox(), await option.boundingBox()]
      return Math.round(Math.abs(a!.x - b!.x))
    })
    .toBeLessThanOrEqual(1)

  await page.goBack()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Ремонт бытовой\s*техники/)
})

test('the Kazakh version has its own page for search engines', async ({ page }) => {
  await page.goto('/kz/')
  await expect(page).toHaveTitle(kazakhTitle)
  await expect(page.locator('html')).toHaveAttribute('lang', 'kk')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/kz\/$/)
  await expect(page.locator('link[hreflang="ru"]')).toHaveAttribute('href', /\.kz\/$/)
  await expect(page.locator('link[hreflang="kk"]')).toHaveAttribute('href', /\/kz\/$/)
  await expect(page.getByRole('heading', { name: 'Нені жөндейміз' })).toBeAttached()
})

test('a request from the Kazakh version opens WhatsApp in Kazakh', async ({ page, context }) => {
  await context.route(/^https:\/\/(wa\.me|api\.whatsapp\.com)\//, (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: '<title>external</title>' }),
  )
  await page.goto('/kz/')
  const form = page.getByRole('form', { name: 'Диагностикаға өтінім' })
  await form.scrollIntoViewIfNeeded()
  await form.getByLabel('Атыңыз').fill('Айгерим')
  await form.getByLabel('Телефон').fill('7011234567')
  const popup = page.waitForEvent('popup')
  await form.getByRole('button', { name: 'Өтінім жіберу' }).click()
  const text = new URL((await popup).url()).searchParams.get('text')
  expect(text).toContain('Сәлеметсіз бе!')
  await expect(form.getByText(/WhatsApp-ты өтінім мәтінімен аштық/)).toBeVisible()
})
