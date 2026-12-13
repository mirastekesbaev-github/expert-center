import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/onest'
import { ErrorPage, errorTexts, type ErrorCode } from '@/pages/error'
import { localeFromPath } from '@/shared/i18n'
import './styles/global.css'

// Apache serves 404.html and 500.html at the address that failed, so the
// language comes from that address (/kz/… → Kazakh).
const root = document.getElementById('root')!
const code = Number(root.dataset.code) as ErrorCode
const locale = localeFromPath(window.location.pathname)
document.documentElement.lang = locale
document.title = `${code} — ${errorTexts[code][locale].title} | Expert Center`

createRoot(root).render(
  <StrictMode>
    <ErrorPage code={code} locale={locale} />
  </StrictMode>,
)
