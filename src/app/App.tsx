import { HomePage } from '@/pages/home'
import { LocaleProvider } from '@/shared/i18n'

export function App() {
  return (
    <LocaleProvider>
      <HomePage />
    </LocaleProvider>
  )
}
