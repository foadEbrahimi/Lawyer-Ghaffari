import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-5 py-10 md:px-10 lg:px-14 xl:px-16 2xl:px-36"
      aria-label="نظرات موکلین"
    >
      <span className="text-persian-blue bg-pattents-blue mb-4 rounded-full px-5 py-2 text-sm font-medium">
        آنچه موکلین می‌گویند
      </span>
      <h2 className="text-persian-blue border-dodger-blue mb-10 rounded-lg border-b-4 pb-2 text-3xl font-bold xl:mb-14">
        نظرات موکلین
      </h2>
      <div className="flex h-full w-full flex-col items-start gap-5 md:flex-row">
        <article className="relative h-[470px] w-full overflow-hidden rounded-xl border border-black/5 p-10 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:w-7/12">
          <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-black/5"></div>
          <div className="bg-light-blue absolute -bottom-20 -left-20 h-32 w-32 rounded-full"></div>
          <div className="flex items-center gap-4">
            <Image
              unoptimized
              loading="lazy"
              src="/images/woman1.jpg"
              width={64}
              height={64}
              className="h-18 w-18 rounded-full object-cover"
              alt="عکس سارا احمدی"
            />
            <div className="flex flex-col gap-1">
              <span className="text-oxford-blue text-2xl font-bold">
                سارا احمدی
              </span>
              <div
                className="flex items-center gap-1"
                aria-label="امتیاز ۵ ستاره"
              >
                {Array.from({ length: 5 }).map((_, index: number) => (
                  <Star
                    key={index}
                    className="fill-yellow-custom text-yellow-custom size-4.5"
                  />
                ))}
              </div>
            </div>
          </div>
          <blockquote className="text-oxford-blue mt-8 mb-8 text-xl leading-8 font-semibold">
            پرونده‌ای داشتم درباره‌ی اختلاف ملکی که چند سال طول کشیده بود. خانم
            غفاری با دقت و دانش بالا باعث شدن که در نهایت حکم به نفع من صادر
            بشه. ممنونم از زحماتشون
          </blockquote>
          <span className="text-persian-blue bg-pattents-blue rounded-full px-4 py-2 text-sm font-medium">
            حقوق تجاری
          </span>
        </article>
        <div className="flex w-full flex-col gap-5 md:w-5/12">
          <article className="w-full rounded-xl border border-black/5 px-4 py-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center gap-4">
              <Image
                unoptimized
                loading="lazy"
                src="/images/man1.jpg"
                width={56}
                height={56}
                className="h-14 w-14 rounded-full object-cover"
                alt="عکس ناصر رسولی"
              />
              <div className="flex flex-col gap-1">
                <span className="text-oxford-blue font-bold"> ناصر رسولی</span>
                <div
                  className="flex items-center gap-1"
                  aria-label="امتیاز ۵ ستاره"
                >
                  {Array.from({ length: 5 }).map((_, index: number) => (
                    <Star
                      key={index}
                      className="fill-yellow-custom text-yellow-custom size-4.5"
                    />
                  ))}
                </div>
              </div>
            </div>
            <blockquote className="text-oxford-blue my-4 text-sm leading-7 font-semibold">
              پرونده‌ی طلاق و حضانت فرزندم برام خیلی حساس بود. خوشبختانه خانم
              غفاری با مهارت بالا تونستن از حقوق من و فرزندم به خوبی دفاع کنن.
              حضورشون باعث آرامش خاطرم شد.
            </blockquote>
            <span className="bg-light-green rounded-lg px-4 py-2 text-sm font-medium text-[#15803D]">
              حقوق خانواده
            </span>
          </article>
          <article className="w-full rounded-xl border border-black/5 px-4 py-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center gap-4">
              <Image
                unoptimized
                loading="lazy"
                src="/images/man2.jpg"
                width={56}
                height={56}
                className="h-14 w-14 rounded-full object-cover"
                alt="عکس علی کاظمی"
              />
              <div className="flex flex-col gap-1">
                <span className="text-oxford-blue font-bold">علی کاظمی</span>
                <div
                  className="flex items-center gap-1"
                  aria-label="امتیاز ۵ ستاره"
                >
                  {Array.from({ length: 5 }).map((_, index: number) => (
                    <Star
                      key={index}
                      className="fill-yellow-custom text-yellow-custom size-4.5"
                    />
                  ))}
                </div>
              </div>
            </div>
            <blockquote className="text-oxford-blue my-4 text-sm leading-7 font-semibold">
              درگیر یک پرونده‌ی کیفری پیچیده بودم و واقعاً نگران آینده‌م بودم.
              خانم غفاری با تسلط کامل و دفاع قوی، باعث شدن که بی‌گناهی‌م ثابت
              بشه. واقعاً ازشون ممنونم.
            </blockquote>
            <span className="text-persian-blue bg-pattents-blue rounded-lg px-4 py-2 text-sm font-medium">
              دعاوی ملکی
            </span>
          </article>
        </div>
      </div>
    </section>
  )
}
