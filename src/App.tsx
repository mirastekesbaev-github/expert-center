import { useCallback, useState } from 'react'
import { About } from './components/About'
import { Advantages } from './components/Advantages'
import { Contacts } from './components/Contacts'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { RequestForm } from './components/RequestForm'
import { Reviews } from './components/Reviews'
import { Services } from './components/Services'
import { scrollToSection } from './lib/scroll'

export function App() {
  const [topic, setTopic] = useState<{ value: string; key: number }>()

  const pickService = useCallback((value: string) => {
    setTopic({ value, key: Date.now() })
    scrollToSection('request')
  }, [])

  return (
    <>
      <Hero />
      <main>
        <Services onPick={pickService} />
        <About />
        <Advantages />
        <Faq />
        <RequestForm topic={topic} />
        <Reviews />
        <Contacts />
      </main>
      <Footer onPick={pickService} />
    </>
  )
}
