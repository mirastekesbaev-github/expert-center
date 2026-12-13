import { BrandLogo, brands } from '@/entities/brand'
import { ServiceCard, services, type Service } from '@/entities/service'
import { useLocale } from '@/shared/i18n'
import { revealDelay } from '@/shared/lib'
import './services.css'

type Props = { onPick: (service: Service) => void }

const texts = {
  ru: { overline: 'Услуги', title: 'Что мы ремонтируем', brandsOverline: 'Бренды', brandsTitle: 'С какими брендами работаем' },
  kk: { overline: 'Қызметтер', title: 'Нені жөндейміз', brandsOverline: 'Брендтер', brandsTitle: 'Қандай брендтермен жұмыс істейміз' },
}

export function Services({ onPick }: Props) {
  const t = texts[useLocale()]
  return (
    <section className="section section--grey services" id="services">
      <div className="container">
        <p className="overline" data-reveal>
          {t.overline}
        </p>
        <h2 className="title" data-reveal>
          {t.title}
        </h2>

        <ul className="services__grid">
          {services.map((service, index) => (
            <li key={service.image} data-reveal {...revealDelay(index)}>
              <ServiceCard service={service} onMore={onPick} />
            </li>
          ))}
        </ul>

        <div className="brands" id="brands">
          <p className="overline" data-reveal>
            {t.brandsOverline}
          </p>
          <h2 className="title" data-reveal>
            {t.brandsTitle}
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
