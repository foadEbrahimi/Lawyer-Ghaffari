import Biography from '@/components/Biography'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import Services from '@/components/Services'

export default function page() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Biography />
      <Services />
    </div>
  )
}
