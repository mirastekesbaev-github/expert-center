import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/onest'
import { initReveal, initSmoothScroll } from '@/shared/lib'
import './styles/global.css'
import { App } from './App'

initSmoothScroll()

const root = document.getElementById('root')!
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
initReveal()
