import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { localeFromPath, localePath, type Locale } from './locales'
import { pageMeta } from './meta'

type LocaleState = { locale: Locale; setLocale: (locale: Locale) => void }

// Without a provider (isolated component tests) the site is Russian.
const LocaleContext = createContext<LocaleState>({ locale: 'ru', setLocale: () => {} })

export const useLocale = () => useContext(LocaleContext).locale
export const useSetLocale = () => useContext(LocaleContext).setLocale

function applyDocumentMeta(locale: Locale) {
  const meta = pageMeta[locale]
  document.documentElement.lang = locale
  document.title = meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
}

/**
 * Keeps the language in the address (/ or /kz/). Switching swaps the text
 * in place, without a reload and without losing the scroll position, and
 * cross-fades the page where the browser supports view transitions.
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setState] = useState<Locale>(() => localeFromPath(window.location.pathname))

  useEffect(() => {
    const onPop = () => setState(localeFromPath(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => applyDocumentMeta(locale), [locale])

  const setLocale = useCallback((next: Locale) => {
    if (next === localeFromPath(window.location.pathname)) return
    window.history.pushState(null, '', localePath(next))
    const swap = () => flushSync(() => setState(next))
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !calm) document.startViewTransition(swap)
    else swap()
  }, [])

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale])
  return <LocaleContext value={value}>{children}</LocaleContext>
}

/**
 * The language without an address of its own: for pages such as 404 that
 * Apache shows at any URL. Switching only swaps the text (with the same
 * cross-fade); the address stays the one that failed.
 */
export function LocaleInPlaceProvider({ initial, children }: { initial: Locale; children: ReactNode }) {
  const [locale, setState] = useState(initial)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    const swap = () => flushSync(() => setState(next))
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !calm) document.startViewTransition(swap)
    else swap()
  }, [])

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale])
  return <LocaleContext value={value}>{children}</LocaleContext>
}
