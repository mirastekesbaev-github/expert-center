import { describe, expect, it } from 'vitest'
import { localeFromPath, localePath, locales } from './locales'
import { pageMeta } from './meta'

describe('locales', () => {
  it.each([
    ['/', 'ru'],
    ['/index.html', 'ru'],
    ['/kz', 'kk'],
    ['/kz/', 'kk'],
    ['/kz/index.html', 'kk'],
    ['/kzt', 'ru'],
  ])('%s is the %s version', (path, locale) => {
    expect(localeFromPath(path)).toBe(locale)
  })

  it('maps every language to a path and back', () => {
    for (const locale of locales) expect(localeFromPath(localePath(locale))).toBe(locale)
  })

  it('has page meta for every language', () => {
    for (const locale of locales) expect(pageMeta[locale].title).toMatch(/^Expert Center — /)
  })
})
