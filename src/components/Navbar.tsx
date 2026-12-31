import Image from 'next/image'

export default function Navbar() {
  return (
    <nav className="mast" aria-label="ناوبری اصلی">
      <a href="#hero"><Image unoptimized src="/images/mg.svg" width={102} height={58} alt="مرضیه غفاری" /></a>
      <div>
        <a href="#biography">درباره من</a>
        <a href="#services">خدمات</a>
        <a href="#success-cases">پرونده‌ها</a>
        <a href="#testimonials">دیدگاه‌ها</a>
        <a href="#contact">تماس</a>
      </div>
      <a className="pill" href="#contact">درخواست مشاوره</a>
    </nav>
  )
}
