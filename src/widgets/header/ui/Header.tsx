import { useEffect, useState } from 'react'
import { contacts, navigation } from '@/shared/config'
import { lockScroll, scrollToSection } from '@/shared/lib'
import { Close, Globe, Menu } from '@/shared/ui'
import './header.css'

export function Header() {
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

      <nav className="header__nav" aria-label="Основное меню">
        {navigation.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header__tools">
        <span className="header__lang" title="Язык сайта">
          <Globe size={18} />
          RU
        </span>
        <button
          type="button"
          className="header__burger"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" data-open={open} hidden={!open}>
        <nav aria-label="Мобильное меню">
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
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
