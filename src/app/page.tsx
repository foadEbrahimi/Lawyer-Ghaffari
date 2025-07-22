import Biography from '@/components/Biography'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import Services from '@/components/Services'
import SuccessCases from '@/components/SuccessCases'
import Testimonials from '@/components/Testimonials'

export default function page() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Biography />
      <Services />
      <SuccessCases />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}
