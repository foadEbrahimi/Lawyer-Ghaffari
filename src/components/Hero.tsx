import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[85vh] items-center overflow-hidden"
      aria-label="بخش معرفی"
    >
      <div className="absolute inset-0 z-0">
        <Image
          unoptimized
          src="/images/office-hero.jpg"
          fill
          loading="lazy"
          alt="دفتر حقوقی مرضیه غفاری"
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>
      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-6 px-6 py-20 md:grid-cols-12">
        <div className="col-span-1 py-12 md:col-span-9">
          <div className="mr-auto max-w-2xl">
            <h1 className="mb-8 text-right text-[48px] font-bold leading-[60px] tracking-tight text-white">
              مرضیه غفاری
              <span className="mt-4 block text-[32px] font-semibold leading-[44px] text-secondary-container">
                وکیل پایه یک دادگستری و مشاور حقوقی
              </span>
            </h1>
            <p className="mb-10 border-r-2 border-secondary/50 pr-6 text-right text-[18px] font-normal leading-[30px] text-white/80">
              تخصص در دعاوی پیچیده تجاری، ملکی و خانواده با رویکردی تحلیلی و
              حرفه‌ای. ارائه راهکارهای حقوقی هوشمندانه برای چالش‌های پیچیده شما.
            </p>
            <div className="flex flex-col justify-end gap-6 sm:flex-row">
              <a
                href="#contact"
                className="rounded bg-secondary px-10 py-4 text-[13px] font-semibold uppercase tracking-wider text-on-secondary shadow-lg transition-all duration-300 hover:shadow-none"
              >
                درخواست مشاوره آنلاین
              </a>
              <a
                href="#biography"
                className="rounded border border-white/40 bg-transparent px-10 py-4 text-[13px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-white hover:text-black"
              >
                درباره من
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
