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
  return (
    <>
      <Hero header={<Header />} />
      <main>
        <Services onPick={() => scrollToSection('request')} />
        <About />
        <Advantages />
        <Faq />
        <RequestSection />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
      <FloatingSocials />
    </>
  )
}
