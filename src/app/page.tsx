import Biography from '@/components/Biography'
import Contact from '@/components/Contact'
import ContactCTA from '@/components/ContactCTA'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import Services from '@/components/Services'
import StatsBar from '@/components/StatsBar'
import SuccessCases from '@/components/SuccessCases'
import Testimonials from '@/components/Testimonials'

export default function page() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <Biography />
        <ContactCTA />
        <SuccessCases />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
