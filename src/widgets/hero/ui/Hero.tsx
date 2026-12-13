import type { ReactNode } from 'react'
import { phoneUrl } from '@/shared/config'
import { useLocale } from '@/shared/i18n'
import { revealDelay } from '@/shared/lib'
import { ArrowRight, Phone } from '@/shared/ui'
import './hero.css'

const texts = {
  ru: {
    overline: 'Сервисный центр',
    title: ['Ремонт бытовой', 'техники'],
    lead: 'Диагностируем поломку, согласуем стоимость и вернём технику в работу.',
    cta: 'Записаться на диагностику',
    call: 'Позвонить',
  },
  kk: {
    overline: 'Сервис орталығы',
    title: ['Тұрмыстық техниканы', 'жөндеу'],
    lead: 'Ақаулықты анықтаймыз, бағасын келісеміз және техниканы қайта іске қосамыз.',
    cta: 'Диагностикаға жазылу',
    call: 'Қоңырау шалу',
  },
}

/** The header is passed in: a widget does not import another widget. */
export function Hero({ header }: { header: ReactNode }) {
  const hero = texts[useLocale()]
  return (
    <section className="hero" id="top">
      <img className="hero__photo" src="/media/hero.webp" alt="" fetchPriority="high" />
      <div className="hero__shade" aria-hidden />
      {header}
      <div className="hero__content">
        <p className="overline overline--light" data-reveal {...revealDelay(1, 120)}>{hero.overline}</p>
        <h1 className="hero__title" data-reveal {...revealDelay(2, 120)}>
          {hero.title[0]}
          <br />
          {hero.title[1]}
        </h1>
        <p className="hero__lead" data-reveal {...revealDelay(3, 120)}>{hero.lead}</p>
        <div className="hero__actions" data-reveal {...revealDelay(4, 120)}>
          {/* On phones only the icon is shown; the name stays for screen readers. */}
          <a className="button button--glass hero__call" href={phoneUrl} aria-label={hero.call}>
            <span className="hero__call-icon" aria-hidden>
              <Phone size={18} />
            </span>
            <span className="hero__call-label">{hero.call}</span>
          </a>
          <a className="button button--amber hero__cta" href="#request">
            {hero.cta}
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  )
}
