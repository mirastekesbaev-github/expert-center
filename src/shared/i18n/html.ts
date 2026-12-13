import { localePath, locales, type Locale } from './locales.ts'
import { pageMeta } from './meta.ts'

const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * Rewrites the page shell for one language version: <html lang>, title,
 * description, Open Graph text, canonical address and the hreflang links
 * between versions. Used by the build for / and /kz/; safe to run twice.
 */
export function localizeHtml(html: string, locale: Locale, origin: string): string {
  const meta = pageMeta[locale]
  const url = (l: Locale) => `${origin}${localePath(l)}`
  const links = [
    `<link rel="canonical" href="${url(locale)}" />`,
    ...locales.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${url('ru')}" />`,
    `<meta property="og:url" content="${url(locale)}" />`,
    `<meta property="og:locale" content="${meta.ogLocale}" />`,
  ]
  return html
    .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${escape(meta.description)}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${escape(meta.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${escape(meta.ogDescription)}"`)
    .replace(/\s*<link rel="(canonical|alternate)"[^>]*>/g, '')
    .replace(/\s*<meta property="og:(url|locale)"[^>]*>/g, '')
    .replace('</head>', `  ${links.join('\n    ')}\n  </head>`)
}

/** sitemap.xml listing both versions as alternates of each other. */
export function sitemap(origin: string): string {
  const alternates = locales
    .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${origin}${localePath(l)}" />`)
    .join('\n')
  const urls = locales.map((l) => `  <url>\n    <loc>${origin}${localePath(l)}</loc>\n${alternates}\n  </url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
}
