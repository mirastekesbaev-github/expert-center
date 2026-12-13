import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/onest'
import { ErrorPage, type ErrorCode } from '@/pages/error'
import { LocaleInPlaceProvider, localeFromPath } from '@/shared/i18n'
import './styles/global.css'

// Apache serves 404.html and 500.html at the address that failed, so the
// language comes from that address (/kz/… → Kazakh).
const root = document.getElementById('root')!
const code = Number(root.dataset.code) as ErrorCode

createRoot(root).render(
  <StrictMode>
    <LocaleInPlaceProvider initial={localeFromPath(window.location.pathname)}>
      <ErrorPage code={code} />
    </LocaleInPlaceProvider>
  </StrictMode>,
)
