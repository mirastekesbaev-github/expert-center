import { services } from '../content'
import { ArrowRight } from './Icons'
import samsung from '../assets/brands/samsung.svg'
import dyson from '../assets/brands/dyson.svg'
import lg from '../assets/brands/lg.svg'
import bosch from '../assets/brands/bosch.svg'

const brands = [
  { name: 'Samsung', logo: samsung, width: 157, height: 24 },
  { name: 'Dyson', logo: dyson, width: 112, height: 43 },
  { name: 'LG', logo: lg, width: 93, height: 43 },
  { name: 'Bosch', logo: bosch, width: 158, height: 38 },
]

type Props = { onPick: (service: string) => void }

export function Services({ onPick }: Props) {
  return (
    <section className="section section--grey services" id="services">
      <div className="container">
        <p className="overline">Услуги</p>
        <h2 className="title">Что мы ремонтируем</h2>

        <ul className="services__grid">
          {services.map((service) => (
            <li key={service.title} className="service-card">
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
                  onClick={() => onPick(service.title)}
                >
                  Подробнее
                  <span className="round-arrow" aria-hidden>
                    <ArrowRight size={14} />
                  </span>
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="brands" id="brands">
          <p className="overline">Бренды</p>
          <h2 className="title">С какими брендами работаем</h2>
          <ul className="brands__list">
            {brands.map((brand) => (
              <li key={brand.name}>
                <img src={brand.logo} alt={brand.name} width={brand.width} height={brand.height} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
