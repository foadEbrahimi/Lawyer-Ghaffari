export default function ContactCTA() {
  return (
    <section
      className="relative overflow-hidden scroll-mt-5 bg-primary-container py-20"
      aria-label="درخواست مشاوره"
    >
      <div className="absolute inset-0 z-0 opacity-5">
        <div
          className="absolute h-full w-full"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        ></div>
      </div>
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 className="mb-6 text-[32px] font-semibold leading-[44px] text-on-primary-container">
          نیاز به مشاوره حقوقی دارید؟
        </h2>
        <p className="mb-10 text-[18px] font-normal leading-[30px] text-on-primary-container/80">
          برای بررسی دقیق پرونده خود و دریافت مشاوره تخصصی، همین حالا وقت ملاقات
          یا مشاوره تلفنی خود را رزرو کنید.
        </p>
        <div className="flex flex-col justify-center gap-6 sm:flex-row">
          <a
            href="#contact"
            className="rounded bg-secondary px-10 py-4 text-[13px] font-semibold uppercase tracking-wider text-on-secondary shadow-sm transition-colors hover:bg-secondary-fixed hover:text-on-secondary-fixed"
          >
            رزرو وقت مشاوره
          </a>
          <a
            href="#contact"
            className="rounded border border-on-primary-container bg-transparent px-10 py-4 text-[13px] font-semibold uppercase tracking-wider text-on-primary-container transition-colors hover:bg-on-primary-container hover:text-primary-container"
          >
            تماس با دفتر
          </a>
        </div>
      </div>
    </section>
  )
}
