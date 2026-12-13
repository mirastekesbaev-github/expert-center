import type { MouseEvent } from 'react'
import { localeLabels, localeNames, localePath, locales, useLocale, useSetLocale, type Locale } from '@/shared/i18n'
import './language-switcher.css'

const groupLabel = { ru: 'Язык сайта', kk: 'Сайт тілі' }

/**
 * An airy glass pill: RU | KZ with a soft thumb that glides to the chosen
 * language. Real links, so each version is reachable without JavaScript.
 */
export function LanguageSwitcher() {
  const locale = useLocale()
  const setLocale = useSetLocale()

  const choose = (event: MouseEvent<HTMLAnchorElement>, next: Locale) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    setLocale(next)
  }

  return (
    <nav className="lang-switch" aria-label={groupLabel[locale]} data-active={locales.indexOf(locale)}>
      <span className="lang-switch__thumb" aria-hidden />
      {locales.map((item) => (
        <a
          key={item}
          className="lang-switch__option"
          href={localePath(item)}
          hrefLang={item}
          lang={item}
          title={localeNames[item]}
          aria-label={localeNames[item]}
          aria-current={item === locale ? 'true' : undefined}
          onClick={(event) => choose(event, item)}
        >
          {localeLabels[item]}
        </a>
      ))}
    </nav>
  )
}
