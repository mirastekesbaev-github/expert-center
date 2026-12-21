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

test('the Kazakh form submits the request and confirms it in Kazakh', async ({ page }) => {
  await page.route('**/request.php', (route) => route.fulfill({ status: 204 }))
  await page.goto('/kz/')
  const form = page.getByRole('form', { name: 'Диагностикаға өтінім' })
  await form.scrollIntoViewIfNeeded()
  await form.getByLabel('Атыңыз').fill('Айгерим')
  await form.getByLabel('Телефон').fill('7011234567')
  await form.getByLabel('Техникаға не болды?').fill('Шаңсорғыш қосылмайды')
  const requestPromise = page.waitForRequest((request) => new URL(request.url()).pathname === '/request.php')
  await form.getByRole('button', { name: 'Өтінім жіберу' }).click()
  const request = await requestPromise
  expect(request.method()).toBe('POST')
  expect(request.postDataJSON()).toEqual({
    name: 'Айгерим', phone: '+77011234567', problem: 'Шаңсорғыш қосылмайды', locale: 'kk',
  })
  await expect(page.getByText('Өтінім жіберілді', { exact: true })).toBeVisible()
})
