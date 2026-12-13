import { RequestForm, type RequestTopic } from '@/features/request-repair'
import { useLocale } from '@/shared/i18n'
import './request-section.css'

const texts = {
  ru: {
    overline: 'Заявка на ремонт',
    title: ['Запишитесь', 'на диагностику'],
    lead: 'Оставьте номер телефона. Мы уточним, что случилось с техникой, и подберём время для диагностики.',
  },
  kk: {
    overline: 'Жөндеуге өтінім',
    title: ['Диагностикаға', 'жазылыңыз'],
    lead: 'Телефон нөміріңізді қалдырыңыз. Техникаға не болғанын нақтылап, диагностикаға ыңғайлы уақыт таңдаймыз.',
  },
}

export function RequestSection({ topic }: { topic?: RequestTopic }) {
  const t = texts[useLocale()]
  return (
    <section className="section request" id="request">
      <div className="container request__row">
        <div className="request__intro" data-reveal="left">
          <p className="overline">{t.overline}</p>
          <h2 className="title">
            {t.title[0]}
            <br />
            {t.title[1]}
          </h2>
          <p className="lead">{t.lead}</p>
        </div>
        <div data-reveal="right">
          <RequestForm topic={topic} />
        </div>
      </div>
    </section>
  )
}
