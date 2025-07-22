import { Building } from 'lucide-react'
import React from 'react'

export default function SuccessCases() {
  return (
    <section
      id="success-cases"
      className="flex min-h-screen w-full flex-col items-center justify-center px-5 py-0 md:px-10 lg:px-14 xl:px-16 2xl:px-36"
    >
      <span className="bg-pattents-blue text-persian-blue mb-4 rounded-full px-5 py-2 text-sm font-medium shadow">
        موفقیت‌ها
      </span>
      <h2 className="border-dodger-blue text-persian-blue mb-10 rounded-lg border-b-4 pb-2 text-3xl font-bold xl:mb-16">
        پرونده‌های موفق
      </h2>
      <div className="flex w-full flex-col items-center justify-center gap-7 md:flex-row">
        {[1, 2, 3].map((item) => (
          <article
            key={item}
            className="group rounded-xl bg-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="bg-pattents-blue flex h-40 items-center justify-center rounded-t-xl">
              <Building
                className="text-blue-ribbon group-hover:text-dodger-blue size-12 transition-colors duration-300"
                aria-label="آیکون ساختمان"
              />
            </div>
            <div className="px-5 py-6">
              <h3 className="text-persian-blue text-xl font-bold">
                پرونده اختلاف تجاری
              </h3>
              <div className="text-oxford-blue mt-2 mb-4 text-sm">
                حوزه: حقوق تجاری | مدت زمان: ۸ ماه
              </div>
              <p className="text-oxford-blue mb-4 font-medium">
                حل اختلاف میان دو شرکت بزرگ تجاری در خصوص نقض قرارداد همکاری و
                جبران خسارت ناشی از آن.
              </p>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#DCFCE7] px-4 py-1.5 text-sm text-[#166534] shadow">
                  موفقیت‌آمیز
                </span>
                <button className="text-blue-ribbon hover:text-dodger-blue font-medium transition-colors duration-200">
                  اطلاعات بیشتر
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <button className="bg-blue-ribbon hover:bg-dodger-blue mt-16 rounded-lg px-7 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105">
        مشاهده تمام نمونه کارها
      </button>
    </section>
  )
}
