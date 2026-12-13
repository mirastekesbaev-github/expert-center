import { contacts, footer, navigation, services } from '../content'
import { MapPin } from './Icons'
import { socials } from './Contacts'

type Props = { onPick: (service: string) => void }

export function Footer({ onPick }: Props) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__logo">EXPERT CENTER</p>
            <p>{footer.about}</p>
          </div>
          <div className="footer__columns">
            <div className="footer__col">
              <h3>Услуги</h3>
              <ul>
                {services.map((service) => (
                  <li key={service.title}>
                    <button type="button" onClick={() => onPick(service.title)}>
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
                {socials.map(({ name, href, Icon }) => (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      <Icon size={20} />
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
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
