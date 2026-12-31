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

export default function Home({ en = false }: { en?: boolean }) {
  return (
    <div className="practice">
      <Navbar en={en} />
      <main>
        <Hero en={en} />
        <Services en={en} />
        <Biography en={en} />
        <StatsBar en={en} />
        <SuccessCases en={en} />
        <Testimonials en={en} />
        <ContactCTA en={en} />
        <Contact en={en} />
      </main>
      <Footer en={en} />
    </div>
  )
}
