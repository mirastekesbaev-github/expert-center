import { expect, test } from '@playwright/test'

// The built site is checked as it will be uploaded to the hosting.
test('serves robots.txt matching the build mode', async ({ request }) => {
  const response = await request.get('/robots.txt')
  expect(response.ok()).toBe(true)
  const body = await response.text()
  if (process.env.EXPECT_STAGE === 'true') expect(body).toContain('Disallow: /')
  else expect(body).toContain('Allow: /')
})

test('stage pages are hidden from search engines', async ({ page }) => {
  await page.goto('/')
  const robots = page.locator('meta[name="robots"]')
  if (process.env.EXPECT_STAGE === 'true') await expect(robots).toHaveAttribute('content', /noindex/)
  else await expect(robots).toHaveCount(0)
})
