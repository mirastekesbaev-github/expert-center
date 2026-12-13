import type { ReactNode } from 'react'
import { useLocale } from '@/shared/i18n'
import { revealDelay } from '@/shared/lib'
import { ArrowRight } from '@/shared/ui'
import './hero.css'

const texts = {
  ru: {
    overline: 'Сервисный центр',
    title: ['Ремонт бытовой', 'техники'],
    lead: 'Диагностируем поломку, согласуем стоимость и вернём технику в работу.',
    cta: 'Записаться на диагностику',
  },
  kk: {
    overline: 'Сервис орталығы',
    title: ['Тұрмыстық техниканы', 'жөндеу'],
    lead: 'Ақаулықты анықтаймыз, бағасын келісеміз және техниканы қайта іске қосамыз.',
    cta: 'Диагностикаға жазылу',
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
        <a className="button button--amber" href="#request" data-reveal {...revealDelay(4, 120)}>
          {hero.cta}
          <ArrowRight />
        </a>
      </div>
    </section>
  )
}
