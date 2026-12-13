import { RequestForm, type RequestTopic } from '@/features/request-repair'
import './request-section.css'

export function RequestSection({ topic }: { topic?: RequestTopic }) {
  return (
    <section className="section request" id="request">
      <div className="container request__row">
        <div className="request__intro">
          <p className="overline">Заявка на ремонт</p>
          <h2 className="title">
            Запишитесь
            <br />
            на диагностику
          </h2>
          <p className="lead">
            Оставьте номер телефона. Мы уточним, что случилось с техникой, и подберём время для диагностики.
          </p>
        </div>
        <RequestForm topic={topic} />
      </div>
    </section>
  )
}
