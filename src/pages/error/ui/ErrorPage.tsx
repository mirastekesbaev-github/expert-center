import { useEffect } from 'react'
import { LanguageSwitcher } from '@/features/switch-language'
import { phoneUrl } from '@/shared/config'
import { localePath, useLocale } from '@/shared/i18n'
import { ArrowRight, Phone } from '@/shared/ui'
import { errorTexts, type ErrorCode } from '../model/texts'
import './error-page.css'

/** 404 and 500: the hero's dark photo, the code in amber, a way back home. */
export function ErrorPage({ code }: { code: ErrorCode }) {
  const locale = useLocale()
  const t = errorTexts[code][locale]

  useEffect(() => {
    document.title = `${code} — ${t.title} | Expert Center`
  }, [code, t.title])

  return (
    <main className="error-page">
      <img className="error-page__photo" src="/media/hero.webp" alt="" />
      <div className="error-page__shade" />
      <header className="error-page__top">
        <a className="error-page__logo" href={localePath(locale)}>
          Expert Center
        </a>
        <LanguageSwitcher />
      </header>
      <div className="error-page__content">
        <p className="error-page__code" aria-hidden>
          {code}
        </p>
        <h1 className="error-page__title">{t.title}</h1>
        <p className="error-page__lead">{t.lead}</p>
        <div className="error-page__actions">
          {/* As in the hero: «Позвонить» first, with the ringing phone. */}
          <a className="button button--glass error-page__call" href={phoneUrl}>
            <span className="error-page__call-icon" aria-hidden>
              <Phone size={18} />
            </span>
            {t.call}
          </a>
          <a className="button button--amber error-page__home" href={localePath(locale)}>
            {t.home}
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </main>
  )
}
