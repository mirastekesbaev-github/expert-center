import { BrandLogo, brands } from '@/entities/brand'
import { ServiceCard, services, type Service } from '@/entities/service'
import { revealDelay } from '@/shared/lib'
import './services.css'

type Props = { onPick: (service: Service) => void }

export function Services({ onPick }: Props) {
  return (
    <section className="section section--grey services" id="services">
      <div className="container">
        <p className="overline" data-reveal>
          Услуги
        </p>
        <h2 className="title" data-reveal>
          Что мы ремонтируем
        </h2>

        <ul className="services__grid">
          {services.map((service, index) => (
            <li key={service.title} data-reveal {...revealDelay(index)}>
              <ServiceCard service={service} onMore={onPick} />
            </li>
          ))}
        </ul>

        <div className="brands" id="brands">
          <p className="overline" data-reveal>
            Бренды
          </p>
          <h2 className="title" data-reveal>
            С какими брендами работаем
          </h2>
          <ul className="brands__list">
            {brands.map((brand, index) => (
              <li key={brand.name} data-reveal="zoom" {...revealDelay(index)}>
                <BrandLogo brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
