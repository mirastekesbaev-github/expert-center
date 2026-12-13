import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { LanguageSwitcher } from '@/features/switch-language'
import { contacts, navigation, phoneUrl, type SectionId } from '@/shared/config'
import { useLocale } from '@/shared/i18n'
import { lockScroll, scrollToSection } from '@/shared/lib'
import { ArrowRight, Close, Menu, Phone } from '@/shared/ui'
import './header.css'

const texts = {
  ru: {
    main: 'Основное меню',
    mobile: 'Мобильное меню',
    open: 'Открыть меню',
    close: 'Закрыть меню',
    call: 'Позвонить',
    cta: 'Записаться на диагностику',
  },
  kk: {
    main: 'Негізгі мәзір',
    mobile: 'Мобильді мәзір',
    open: 'Мәзірді ашу',
    close: 'Мәзірді жабу',
    call: 'Қоңырау шалу',
    cta: 'Диагностикаға жазылу',
  },
}

export function Header() {
  const locale = useLocale()
  const t = texts[locale]
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  // Where the menu is a burger, the header sticks to the top as a glass
  // panel: it appears once the page is scrolled, dark over the hero photo
  // and light over the sections below. Set as attributes on scroll, so
  // React does not re-render.
  useEffect(() => {
    const header = headerRef.current
    const hero = document.getElementById('top')
    if (!header) return
    let frame = 0
    const update = () => {
      frame = 0
      const box = header.getBoundingClientRect()
      header.dataset.scrolled = String(window.scrollY > 4)
      const heroBottom = hero?.getBoundingClientRect().bottom ?? 0
      header.dataset.surface = heroBottom > box.top + box.height / 2 ? 'dark' : 'light'
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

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

  // Close first, scroll once the page is unlocked and laid out again.
  const goTo = (id: SectionId) => {
    setOpen(false)
    requestAnimationFrame(() => scrollToSection(id))
  }

  return (
    <header ref={headerRef} className="header">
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

      {/* Always rendered, so it can animate out; hidden with visibility (CSS)
          when closed, which also takes it out of the tab order. */}
      <div id="mobile-menu" className="mobile-menu" data-open={open} inert={!open}>
        <nav aria-label={t.mobile}>
          {navigation.map((item, index) => (
            <a
              key={item.id}
              className="mobile-menu__link"
              href={`#${item.id}`}
              style={{ '--i': index } as CSSProperties}
              onClick={(event) => {
                event.preventDefault()
                goTo(item.id)
              }}
            >
              <span className="mobile-menu__index" aria-hidden>
                {String(index + 1).padStart(2, '0')}
              </span>
              {item.label[locale]}
              <span className="mobile-menu__arrow" aria-hidden>
                <ArrowRight size={14} />
              </span>
            </a>
          ))}
        </nav>
        <div className="mobile-menu__actions" style={{ '--i': navigation.length } as CSSProperties}>
          <a className="button mobile-menu__call" href={phoneUrl}>
            <Phone size={16} />
            {t.call}
          </a>
          <a
            className="button button--amber"
            href="#request"
            onClick={(event) => {
              event.preventDefault()
              goTo('request')
            }}
          >
            {t.cta}
          </a>
        </div>
      </div>
    </header>
  )
}
