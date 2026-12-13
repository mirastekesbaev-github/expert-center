import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { localizeHtml, sitemap } from './html'

const shell = readFileSync(join(import.meta.dirname, '../../../index.html'), 'utf8')
const origin = 'https://expert-center.kz'

describe('localizeHtml', () => {
  it('turns the shell into the Kazakh page', () => {
    const html = localizeHtml(shell, 'kk', origin)
    expect(html).toContain('<html lang="kk"')
    expect(html).toContain('<title>Expert Center — тұрмыстық техниканы жөндеу</title>')
    expect(html).toMatch(/<meta name="description" content="Expert Center сервис орталығы/)
    expect(html).toContain('<link rel="canonical" href="https://expert-center.kz/kz/" />')
    expect(html).toContain('<link rel="alternate" hreflang="ru" href="https://expert-center.kz/" />')
    expect(html).toContain('<link rel="alternate" hreflang="kk" href="https://expert-center.kz/kz/" />')
    expect(html).toContain('<meta property="og:locale" content="kk_KZ" />')
    expect(html).not.toMatch(/ремонт бытовой/)
  })

  it('can be applied again without duplicating links', () => {
    const twice = localizeHtml(localizeHtml(shell, 'ru', origin), 'kk', origin)
    expect(twice).toBe(localizeHtml(shell, 'kk', origin))
    expect(twice.match(/rel="canonical"/g)).toHaveLength(1)
  })
})

describe('sitemap', () => {
  it('lists both versions with hreflang alternates', () => {
    const xml = sitemap(origin)
    expect(xml).toContain('<loc>https://expert-center.kz/</loc>')
    expect(xml).toContain('<loc>https://expert-center.kz/kz/</loc>')
    expect(xml.match(/hreflang="kk"/g)).toHaveLength(2)
  })
})
