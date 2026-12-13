import { useCallback, useState } from 'react'
import type { Service } from '@/entities/service'
import type { RequestTopic } from '@/features/request-repair'
import { useLocale } from '@/shared/i18n'
import { scrollToSection } from '@/shared/lib'
import { About } from '@/widgets/about'
import { Advantages } from '@/widgets/advantages'
import { Contacts } from '@/widgets/contacts'
import { Faq } from '@/widgets/faq'
import { FloatingSocials } from '@/widgets/floating-socials'
import { Footer } from '@/widgets/footer'
import { Header } from '@/widgets/header'
import { Hero } from '@/widgets/hero'
import { RequestSection } from '@/widgets/request'
import { Reviews } from '@/widgets/reviews'
import { Services } from '@/widgets/services'

export function HomePage() {
  const locale = useLocale()
  const [topic, setTopic] = useState<RequestTopic>()

  // "Подробнее" on a service puts it into the request form and scrolls there.
  const pickService = useCallback((service: Service) => {
    setTopic({ value: service.title[locale], key: Date.now() })
    scrollToSection('request')
  }, [locale])

  return (
    <>
      <Hero header={<Header />} />
      <main>
        <Services onPick={pickService} />
        <About />
        <Advantages />
        <Faq />
        <RequestSection topic={topic} />
        <Reviews />
        <Contacts />
      </main>
      <Footer onPick={pickService} />
      <FloatingSocials />
    </>
  )
}
