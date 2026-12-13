import { useEffect, useState } from 'react'
import { LanguageSwitcher } from '@/features/switch-language'
import { contacts, navigation } from '@/shared/config'
import { useLocale } from '@/shared/i18n'
import { lockScroll, scrollToSection } from '@/shared/lib'
import { Close, Menu } from '@/shared/ui'
import './header.css'

const texts = {
  ru: { main: 'Основное меню', mobile: 'Мобильное меню', open: 'Открыть меню', close: 'Закрыть меню' },
  kk: { main: 'Негізгі мәзір', mobile: 'Мобильді мәзір', open: 'Мәзірді ашу', close: 'Мәзірді жабу' },
}

export function Header() {
  const locale = useLocale()
  const t = texts[locale]
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    lockScroll(true)
    return () => {
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open])

  return (
    <header className="header">
      <a className="header__logo" href="#top">
        {contacts.brand}
      </a>

      <nav className="header__nav" aria-label={t.main}>
        {navigation.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label[locale]}
          </a>
        ))}
      </nav>

      <div className="header__tools">
        <LanguageSwitcher />
        <button
          type="button"
          className="header__burger"
          aria-label={open ? t.close : t.open}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" data-open={open} hidden={!open}>
        <nav aria-label={t.mobile}>
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => {
                // Close first, scroll once the page is unlocked and laid out again.
                event.preventDefault()
                setOpen(false)
                requestAnimationFrame(() => scrollToSection(item.id))
              }}
            >
              {item.label[locale]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
