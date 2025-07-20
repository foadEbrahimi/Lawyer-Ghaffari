import { Building } from 'lucide-react'
import React from 'react'

export default function SuccessCases() {
  return (
    <div
      id="success-cases"
      className="my-10 flex min-h-screen flex-col items-center justify-center px-5 py-10 md:my-0 md:px-10 md:py-0 lg:px-14 xl:px-16 2xl:px-36"
    >
      <span className="text-persian-blue bg-pattents-blue mb-4 rounded-full px-5 py-2 text-sm font-medium">
        موفقیت‌ها
      </span>
      <span className="text-persian-blue border-dodger-blue mb-10 rounded-lg border-b-4 pb-2 text-3xl font-bold xl:mb-16">
        پرونده‌های موفق
      </span>
      <div className="flex w-full flex-col items-center justify-center gap-5 md:flex-row lg:gap-7">
        <div className="rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="bg-pattents-blue flex h-[10rem] items-center justify-center rounded-t-xl">
            <Building className="text-blue-ribbon size-12" />
          </div>
          <div className="px-5 py-6">
            <span className="text-persian-blue text-xl font-bold">
              پرونده اختلاف تجاری
            </span>
            <div className="text-oxford-blue mt-2 mb-4 text-sm">
              حوزه: حقوق تجاری | مدت زمان: ۸ ماه
            </div>
            <p className="text-oxford-blue mb-4 font-medium">
              حل اختلاف میان دو شرکت بزرگ تجاری در خصوص نقض قرارداد همکاری و
              جبران خسارت ناشی از آن.
            </p>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#DCFCE7] px-4 py-1.5 text-sm text-[#166534]">
                موفقیت‌آمیز
              </span>
              <button className="text-blue-ribbon font-medium">
                اطلاعات بیشتر
              </button>
            </div>
          </div>
        </div>
        <div className="rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="bg-pattents-blue flex h-[10rem] items-center justify-center rounded-t-xl">
            <Building className="text-blue-ribbon size-12" />
          </div>
          <div className="px-5 py-6">
            <span className="text-persian-blue text-xl font-bold">
              پرونده اختلاف تجاری
            </span>
            <div className="text-oxford-blue mt-2 mb-4 text-sm">
              حوزه: حقوق تجاری | مدت زمان: ۸ ماه
            </div>
            <p className="text-oxford-blue mb-4 font-medium">
              حل اختلاف میان دو شرکت بزرگ تجاری در خصوص نقض قرارداد همکاری و
              جبران خسارت ناشی از آن.
            </p>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#DCFCE7] px-4 py-1.5 text-sm text-[#166534]">
                موفقیت‌آمیز
              </span>
              <button className="text-blue-ribbon font-medium">
                اطلاعات بیشتر
              </button>
            </div>
          </div>
        </div>
        <div className="rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="bg-pattents-blue flex h-[10rem] items-center justify-center rounded-t-xl">
            <Building className="text-blue-ribbon size-12" />
          </div>
          <div className="px-5 py-6">
            <span className="text-persian-blue text-xl font-bold">
              پرونده اختلاف تجاری
            </span>
            <div className="text-oxford-blue mt-2 mb-4 text-sm">
              حوزه: حقوق تجاری | مدت زمان: ۸ ماه
            </div>
            <p className="text-oxford-blue mb-4 font-medium">
              حل اختلاف میان دو شرکت بزرگ تجاری در خصوص نقض قرارداد همکاری و
              جبران خسارت ناشی از آن.
            </p>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#DCFCE7] px-4 py-1.5 text-sm text-[#166534]">
                موفقیت‌آمیز
              </span>
              <button className="text-blue-ribbon font-medium">
                اطلاعات بیشتر
              </button>
            </div>
          </div>
        </div>
      </div>
      <button className="bg-blue-ribbon mt-16 rounded-lg px-5 py-3 font-medium text-white">
        مشاهده تمام نمونه کارها
      </button>
    </div>
  )
}
