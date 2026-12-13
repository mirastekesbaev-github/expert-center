import { useLocale } from '@/shared/i18n'
import { ArrowRight } from '@/shared/ui'
import type { Service } from '../model/services'
import './service-card.css'

type Props = { service: Service; onMore: (service: Service) => void }

const BOX = { width: 308.5, height: 231 }
const pctX = (value: number) => `${(value / BOX.width) * 100}%`
const pctY = (value: number) => `${(value / BOX.height) * 100}%`

const more = { ru: 'Подробнее', kk: 'Толығырақ' }

export function ServiceCard({ service, onMore }: Props) {
  const locale = useLocale()
  const { photo, shadow } = service
  const title = service.title[locale]
  return (
    <article className="service-card">
      <div className="service-card__media">
        <span className="service-card__backdrop" aria-hidden />
        <span className="service-card__shadow" style={{ left: pctX(shadow.x), width: pctX(shadow.width) }} aria-hidden />
        <img
          src={service.image}
          alt={title}
          width={1152}
          height={864}
          loading="lazy"
          style={{ left: pctX(photo.x), top: pctY(photo.y), width: pctX(photo.width) }}
        />
      </div>
      <div className="service-card__body">
        <h3>{title}</h3>
        <p>{service.text[locale]}</p>
        <button
          type="button"
          className="service-card__more"
          aria-label={`${more[locale]}: ${title}`}
          onClick={() => onMore(service)}
        >
          {more[locale]}
          <span className="round-arrow" aria-hidden>
            <ArrowRight size={14} />
          </span>
        </button>
      </div>
    </article>
  )
}
