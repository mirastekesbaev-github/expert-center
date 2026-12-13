import { phoneUrl } from '@/shared/config'
import { localePath, type Locale } from '@/shared/i18n'
import { ArrowRight, Phone } from '@/shared/ui'
import { errorTexts, type ErrorCode } from '../model/texts'
import './error-page.css'

/** 404 and 500: the hero's dark photo, the code in amber, a way back home. */
export function ErrorPage({ code, locale }: { code: ErrorCode; locale: Locale }) {
  const t = errorTexts[code][locale]
  return (
    <main className="error-page">
      <img className="error-page__photo" src="/media/hero.webp" alt="" />
      <div className="error-page__shade" />
      <a className="error-page__logo" href={localePath(locale)}>
        Expert Center
      </a>
      <div className="error-page__content">
        <p className="error-page__code" aria-hidden>
          {code}
        </p>
        <h1 className="error-page__title">{t.title}</h1>
        <p className="error-page__lead">{t.lead}</p>
        <div className="error-page__actions">
          <a className="button button--amber error-page__home" href={localePath(locale)}>
            {t.home}
            <ArrowRight size={18} />
          </a>
          <a className="button button--glass" href={phoneUrl}>
            <Phone size={18} />
            {t.call}
          </a>
        </div>
      </div>
    </main>
  )
}
