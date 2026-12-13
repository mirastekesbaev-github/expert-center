import { useEffect } from 'react'
import { LanguageSwitcher } from '@/features/switch-language'
import { phoneUrl, whatsappUrl } from '@/shared/config'
import { localePath, useLocale } from '@/shared/i18n'
import { ArrowRight, Phone } from '@/shared/ui'
import { errorTexts, type ErrorCode } from '../model/texts'
import './error-page.css'

/**
 * 404, 500 and «the site is being built»: the hero's dark photo, the code (or
 * a badge) in amber, a call and one more way on.
 */
export function ErrorPage({ code }: { code: ErrorCode }) {
  const locale = useLocale()
  const t = errorTexts[code][locale]
  const soon = code === 'soon'

  useEffect(() => {
    document.title = soon ? `Expert Center — ${t.title}` : `${code} — ${t.title} | Expert Center`
  }, [code, soon, t.title])

  return (
    <main className={soon ? 'error-page error-page--soon' : 'error-page'}>
      <img className="error-page__photo" src="/media/hero.webp" alt="" />
      <div className="error-page__shade" />
      <header className="error-page__top">
        <a className="error-page__logo" href={localePath(locale)}>
          Expert Center
        </a>
        <LanguageSwitcher />
      </header>
      <div className="error-page__content">
        {t.badge ? (
          <p className="error-page__badge">
            <span className="error-page__badge-dot" aria-hidden />
            {t.badge}
          </p>
        ) : (
          <p className="error-page__code" aria-hidden>
            {code}
          </p>
        )}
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
          {soon ? (
            <a className="button button--amber error-page__home" href={whatsappUrl()} target="_blank" rel="noreferrer">
              {t.next}
              <ArrowRight size={18} />
            </a>
          ) : (
            <a className="button button--amber error-page__home" href={localePath(locale)}>
              {t.next}
              <ArrowRight size={18} />
            </a>
          )}
        </div>
      </div>
    </main>
  )
}
