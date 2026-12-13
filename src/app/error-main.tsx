import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/onest'
import { ErrorPage, type ErrorCode } from '@/pages/error'
import { LocaleInPlaceProvider, localeFromPath } from '@/shared/i18n'
import './styles/global.css'

// Apache serves 404.html and 500.html at the address that failed, and before
// the launch soon.html stands in for / and /kz/: the language comes from that
// address (/kz/… → Kazakh).
const root = document.getElementById('root')!
const raw = root.dataset.code
const code = (raw === 'soon' ? raw : Number(raw)) as ErrorCode

createRoot(root).render(
  <StrictMode>
    <LocaleInPlaceProvider initial={localeFromPath(window.location.pathname)}>
      <ErrorPage code={code} />
    </LocaleInPlaceProvider>
  </StrictMode>,
)
