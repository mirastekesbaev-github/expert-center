import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { LanguageSwitcher } from '@/features/switch-language'
import { contacts, navigation, socials, type SectionId } from '@/shared/config'
import { useLocale } from '@/shared/i18n'
import { lockScroll, scrollToSection } from '@/shared/lib'
import { ArrowRight, Close, Menu, SocialIcon } from '@/shared/ui'
import './header.css'

const texts = {
  ru: {
    main: 'Основное меню',
    mobile: 'Мобильное меню',
    open: 'Открыть меню',
    close: 'Закрыть меню',
  },
  kk: {
    main: 'Негізгі мәзір',
    mobile: 'Мобильді мәзір',
    open: 'Мәзірді ашу',
    close: 'Мәзірді жабу',
  },
}

export function Header() {
  const locale = useLocale()
  const t = texts[locale]
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const burgerRef = useRef<HTMLButtonElement>(null)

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
    // A tap anywhere outside the menu closes it (the burger toggles it itself).
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (menuRef.current?.contains(target) || burgerRef.current?.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    lockScroll(true)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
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
          ref={burgerRef}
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
      <div ref={menuRef} id="mobile-menu" className="mobile-menu" data-open={open} inert={!open}>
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
        {/* Below the list: opening hours and the socials. */}
        <div className="mobile-menu__footer" style={{ '--i': navigation.length } as CSSProperties}>
          {/* "Ежедневно 9:00–18:00, вс — выходной" on two lines: hours, day off. */}
          <p className="mobile-menu__hours">
            {contacts.hoursShort[locale].split(', ').map((part) => (
              <span key={part}>{part}</span>
            ))}
          </p>
          <ul className="mobile-menu__socials">
            {socials.map(({ name, href }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                  <SocialIcon name={name} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
