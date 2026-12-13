import { BrandLogo, brands } from '@/entities/brand'
import { ServiceCard, services, type Service } from '@/entities/service'
import './services.css'

type Props = { onPick: (service: Service) => void }

export function Services({ onPick }: Props) {
  return (
    <section className="section section--grey services" id="services">
      <div className="container">
        <p className="overline">Услуги</p>
        <h2 className="title">Что мы ремонтируем</h2>

        <ul className="services__grid">
          {services.map((service) => (
            <li key={service.title}>
              <ServiceCard service={service} onMore={onPick} />
            </li>
          ))}
        </ul>

        <div className="brands" id="brands">
          <p className="overline">Бренды</p>
          <h2 className="title">С какими брендами работаем</h2>
          <ul className="brands__list">
            {brands.map((brand) => (
              <li key={brand.name}>
                <BrandLogo brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
