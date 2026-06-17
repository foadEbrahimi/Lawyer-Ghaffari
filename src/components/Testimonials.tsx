import { Quote } from 'lucide-react'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-surface-container-low scroll-mt-5 py-20"
      aria-label="نظرات موکلین"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-[32px] font-semibold leading-[44px] text-on-surface">
            نظرات موکلین و مراجعین
          </h2>
          <div className="mx-auto h-px w-24 bg-secondary"></div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Testimonial 1 */}
          <div className="rounded border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-sm">
            <Quote className="mb-4 block text-4xl text-secondary" />
            <p className="mb-6 text-[16px] font-normal leading-[26px] text-on-surface-variant">
              تخصص و دقت خانم غفاری در پرونده ملکی ما واقعاً ستودنی بود. ایشان
              با تسلط کامل بر قوانین، بهترین نتیجه را برای ما رقم زدند.
            </p>
            <div className="flex items-center">
              <div className="ml-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface-dim font-bold text-primary">
                م
              </div>
              <span className="text-[20px] font-semibold leading-[28px] text-on-surface">
                مهندس رضایی
              </span>
            </div>
          </div>
          {/* Testimonial 2 */}
          <div className="rounded border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-sm">
            <Quote className="mb-4 block text-4xl text-secondary" />
            <p className="mb-6 text-[16px] font-normal leading-[26px] text-on-surface-variant">
              در دعاوی تجاری شرکت، مشاوره های ایشان بسیار راهگشا بود. تعهد و
              اخلاق حرفه ای ایشان در تمام مراحل کار مشهود است.
            </p>
            <div className="flex items-center">
              <div className="ml-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface-dim font-bold text-primary">
                س
              </div>
              <span className="text-[20px] font-semibold leading-[28px] text-on-surface">
                سارا احمدی
              </span>
            </div>
          </div>
          {/* Testimonial 3 */}
          <div className="rounded border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-sm">
            <Quote className="mb-4 block text-4xl text-secondary" />
            <p className="mb-6 text-[16px] font-normal leading-[26px] text-on-surface-variant">
              صبر و حوصله خانم وکیل در پرونده خانوادگی من باعث شد با آرامش خاطر
              مراحل قانونی را طی کنم. از ایشان بسیار سپاسگزارم.
            </p>
            <div className="flex items-center">
              <div className="ml-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface-dim font-bold text-primary">
                ع
              </div>
              <span className="text-[20px] font-semibold leading-[28px] text-on-surface">
                علی مرادی
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
