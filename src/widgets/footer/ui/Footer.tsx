import { useLocale } from '@/shared/i18n'
import './footer.css'

const rights = { ru: 'Все права защищены.', kk: 'Барлық құқықтар қорғалған.' }

const year = new Date().getFullYear()

/** Just the copyright line: the contacts and the menu live elsewhere on the page. */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__bottom">
          <p>
            © {year} Expert Center. {rights[useLocale()]}
          </p>
        </div>
      </div>
    </footer>
  )
}
