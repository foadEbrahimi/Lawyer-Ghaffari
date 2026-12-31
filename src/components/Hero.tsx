import PracticeAreas from './PracticeAreas'
import Image from 'next/image'
import { ArrowDownLeft } from 'lucide-react'

export default function Hero({ en }: { en: boolean }) {
  return (
    <section id="hero" aria-labelledby="name">
      <div className="portrait">
        <Image
          unoptimized
          priority
          fill
          src="/images/lawyer.webp"
          alt={en ? 'Marzieh Ghaffari' : 'مرضیه غفاری'}
        />
      </div>
      <div className="signature">
        <p>{en ? 'Attorney at Law' : 'وکیل پایه یک دادگستری'}</p>
        <h1 id="name">
          {en ? 'Marzieh' : 'مرضیه'} <span>{en ? 'Ghaffari' : 'غفاری'}</span>
        </h1>
        <PracticeAreas en={en} />
        <a href="#biography">
          {en ? 'About me' : 'آشنایی با من'} <ArrowDownLeft aria-hidden />
        </a>
      </div>
      <small lang={en ? 'fa' : 'en'} dir={en ? 'rtl' : 'ltr'}>
        {en ? 'مرضیه غفاری' : 'MARZIEH GHAFFARI'}
      </small>
    </section>
  )
}
