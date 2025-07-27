import React from 'react'
import { Baby, Gavel, LandPlot } from 'lucide-react'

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
        <article
          key={1}
          className="group w-full rounded-xl bg-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl md:w-1/3"
        >
          <div className="bg-pattents-blue flex h-40 items-center justify-center rounded-t-xl">
            <LandPlot
              className="text-blue-ribbon group-hover:text-dodger-blue size-12 transition-colors duration-300"
              aria-label="آیکون زمین و املاک"
            />
          </div>
          <div className="px-5 py-6">
            <h3 className="text-persian-blue text-xl font-bold">
              اختلاف ملکی – حقوقی
            </h3>
            <div className="text-oxford-blue mt-2 mb-4 text-sm">
              حوزه: حقوقی | مدت زمان: 4 ماه
            </div>
            <p className="text-oxford-blue mb-4 line-clamp-3 font-medium">
              موکل با شریک سابق خود درباره مالکیت یک قطعه زمین دچار اختلاف شده
              بود. با بررسی دقیق اسناد، تنظیم لایحه قوی و دفاع در چند جلسه
              دادگاه، موفق به اخذ رأی قطعی شد.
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
        <article
          key={2}
          className="group w-full rounded-xl bg-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl md:w-1/3"
        >
          <div className="bg-pattents-blue flex h-40 items-center justify-center rounded-t-xl">
            <Baby
              className="text-blue-ribbon group-hover:text-dodger-blue size-12 transition-colors duration-300"
              aria-label="آیکون کودک"
            />
          </div>
          <div className="px-5 py-6">
            <h3 className="text-persian-blue text-xl font-bold">
              حضانت فرزند – خانواده
            </h3>
            <div className="text-oxford-blue mt-2 mb-4 text-sm">
              حوزه: حقوق خانواده | مدت زمان: 2 ماه
            </div>
            <p className="text-oxford-blue mb-4 font-medium">
              در ابتدا حضانت به پدر داده شده بود، اما با ارائه مدارک معتبر و
              دفاع دقیق، رأی اولیه نقض و حضانت به مادر داده شد.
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
        <article
          key={3}
          className="group w-full rounded-xl bg-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl md:w-1/3"
        >
          <div className="bg-pattents-blue flex h-40 items-center justify-center rounded-t-xl">
            <Gavel
              className="text-blue-ribbon group-hover:text-dodger-blue size-12 transition-colors duration-300"
              aria-label="آیکون قضاوت و دادگاه"
            />
          </div>
          <div className="px-5 py-6">
            <h3 className="text-persian-blue text-xl font-bold">
              اتهام سرقت – کیفری
            </h3>
            <div className="text-oxford-blue mt-2 mb-4 text-sm">
              حوزه: کیفری | مدت زمان: 3 ماه
            </div>
            <p className="text-oxford-blue mb-4 font-medium">
              موکل به اشتباه متهم به سرقت شده بود. با ارائه مدارک و مستندات، از
              جمله تصاویر دوربین‌های مداربسته و گواهی شاهدان، بی‌گناهی اثبات شد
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
      </div>
      <button className="bg-blue-ribbon hover:bg-dodger-blue mt-16 rounded-lg px-7 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105">
        مشاهده تمام نمونه کارها
      </button>
    </section>
  )
}
