import { services, type Service } from '@/entities/service'
import { contacts, navigation, socials } from '@/shared/config'
import { MapPin, SocialIcon } from '@/shared/ui'
import './footer.css'

const about = 'Сервисный центр по ремонту бытовой техники. Честная диагностика, оригинальные запчасти и гарантия на работу.'

const year = new Date().getFullYear()

type Props = { onPick: (service: Service) => void }

export function Footer({ onPick }: Props) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top" data-reveal>
          <div className="footer__brand">
            <p className="footer__logo">EXPERT CENTER</p>
            <p>{about}</p>
          </div>
          <div className="footer__columns">
            <div className="footer__col">
              <h3>Услуги</h3>
              <ul>
                {services.map((service) => (
                  <li key={service.title}>
                    <button type="button" onClick={() => onPick(service)}>
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <nav className="footer__col" aria-label="Компания">
              <h3>Компания</h3>
              <ul>
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="footer__col">
              <h3>Мы на связи</h3>
              <ul>
                {socials.map(({ name, href }) => (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      <SocialIcon name={name} size={20} />
                      {name}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={contacts.twoGisUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin size={20} />
                    2ГИС
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© {year} Expert Center. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
