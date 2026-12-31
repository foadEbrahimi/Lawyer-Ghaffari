import Image from 'next/image'
import { ArrowDownLeft } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="name">
      <div className="portrait">
        <Image unoptimized priority fill src="/images/lawyer.webp" alt="مرضیه غفاری" />
      </div>
      <div className="signature">
        <p>وکیل پایه یک دادگستری</p>
        <h1 id="name">مرضیه <span>غفاری</span></h1>
        <a href="#biography">آشنایی با من <ArrowDownLeft aria-hidden /></a>
      </div>
      <small lang="en" dir="ltr">MARZIEH GHAFFARI</small>
    </section>
  )
}
