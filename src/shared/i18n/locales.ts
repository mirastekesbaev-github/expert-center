// The site has two language versions with their own addresses:
// Russian at / and Kazakh at /kz/ (so each one can be indexed).

export const locales = ['ru', 'kk'] as const
export type Locale = (typeof locales)[number]

/** A value written in every language of the site. */
export type Localized<T = string> = Record<Locale, T>

export const defaultLocale: Locale = 'ru'

const paths: Localized = { ru: '/', kk: '/kz/' }

/** Short name on the language switcher. */
export const localeLabels: Localized = { ru: 'RU', kk: 'KZ' }
/** Full name of each language, written in that language. */
export const localeNames: Localized = { ru: 'Русский', kk: 'Қазақша' }

export const localePath = (locale: Locale) => paths[locale]

export function localeFromPath(pathname: string): Locale {
  return /^\/kz(\/|$)/.test(pathname) ? 'kk' : defaultLocale
}
