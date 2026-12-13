import { ArrowRight } from '@/shared/ui'
import type { Service } from '../model/services'
import './service-card.css'

type Props = { service: Service; onMore: (service: Service) => void }

export function ServiceCard({ service, onMore }: Props) {
  return (
    <article className="service-card">
      <div className="service-card__media">
        <span className="service-card__shadow" aria-hidden />
        <img src={service.image} alt={service.title} width={360} height={270} loading="lazy" />
      </div>
      <div className="service-card__body">
        <h3>{service.title}</h3>
        <p>{service.text}</p>
        <button
          type="button"
          className="service-card__more"
          aria-label={`Подробнее: ${service.title}`}
          onClick={() => onMore(service)}
        >
          Подробнее
          <span className="round-arrow" aria-hidden>
            <ArrowRight size={14} />
          </span>
        </button>
      </div>
    </article>
  )
}
