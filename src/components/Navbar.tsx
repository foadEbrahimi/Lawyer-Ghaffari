import Image from 'next/image'

export default function Navbar({ en }: { en: boolean }) {
  return (
    <nav className="mast" aria-label={en ? 'Main navigation' : 'ناوبری اصلی'}>
      <a href="#hero">
        <Image
          unoptimized
          src="/images/mg.svg"
          width={102}
          height={58}
          alt={en ? 'Marzieh Ghaffari' : 'مرضیه غفاری'}
        />
      </a>
      <div>
        <a href="#biography">{en ? 'About' : 'درباره من'}</a>
        <a href="#services">{en ? 'Services' : 'خدمات'}</a>
        <a href="#success-cases">{en ? 'Cases' : 'پرونده‌ها'}</a>
        <a href="#testimonials">{en ? 'Reviews' : 'دیدگاه‌ها'}</a>
        <a href="#contact">{en ? 'Contact' : 'تماس'}</a>
      </div>
      <span className="nav-actions">
        <a
          href={en ? '/' : '/en'}
          className="locale"
          dir="ltr"
          hrefLang={en ? 'fa' : 'en'}
          aria-label={en ? 'Switch to Persian' : 'تغییر زبان به انگلیسی'}
        >
          <span className={en ? '' : 'active'} lang="fa">
            فا
          </span>
          <span className={en ? 'active' : ''} lang="en">
            EN
          </span>
        </a>
        <a className="pill" href="#contact">
          {en ? 'Consultation' : 'درخواست مشاوره'}
        </a>
      </span>
    </nav>
  )
}
