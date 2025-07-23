import { BriefcaseBusiness, GraduationCap, Trophy } from 'lucide-react'
import Image from 'next/image'
import img from '../../public/images/Container.png'

export default function Biography() {
  return (
    <section
      id="biography"
      className="flex min-h-screen flex-col items-center justify-center px-5 py-10 md:px-10 md:py-0 lg:px-14 xl:px-16 2xl:px-36"
      aria-label="بیوگرافی وکیل"
    >
      <span className="text-persian-blue bg-pattents-blue mb-4 rounded-full px-5 py-2 text-sm font-medium">
        درباره من
      </span>
      <h2 className="text-persian-blue border-dodger-blue mb-10 rounded-lg border-b-4 pb-2 text-3xl font-bold xl:mb-16">
        بیوگرافی
      </h2>
      <div className="flex flex-col items-center gap-5 md:flex-row">
        <div className="w-full flex-1 md:max-w-lg">
          <Image
            src="/images/Container.png"
            unoptimized
            alt="تصویر دکتر مرضیه غفاری وکیل پایه یک دادگستری"
            width={500}
            height={500}
          />
        </div>
        <div className="flex-1">
          <h3 className="text-blue-ribbon mb-5 text-2xl font-bold">
            دکتر مرضیه غفاری
          </h3>
          <p className="text-oxford-blue mb-6 text-lg">
            دکتر مرضیه غفاری فارغ‌التحصیل دانشگاه تهران در رشته حقوق و دارای
            مدرک دکترای حقوق بین‌الملل است. ایشان با بیش از ۱۵ سال سابقه در
            زمینه‌های مختلف حقوقی، یکی از برجسته‌ترین وکلای کشور محسوب می‌شوند.
          </p>
          <p className="text-oxford-blue mb-6 text-lg">
            تخصص اصلی دکتر غفاری در حوزه‌های حقوق تجاری، حقوق خانواده و دعاوی
            ملکی است. ایشان تاکنون در بیش از ۵۰۰ پرونده حقوقی موفق به احقاق حق
            موکلین خود شده‌اند و همواره با تکیه بر اصول اخلاقی و حرفه‌ای، خدمات
            حقوقی با کیفیت ارائه داده‌اند.
          </p>
          <div className="flex items-center gap-1 sm:gap-5">
            <div className="bg-zumthor flex w-1/3 flex-col items-center gap-2 rounded-lg px-5 py-3 sm:w-fit sm:flex-row">
              <GraduationCap className="stroke-blue-ribbon size-6 md:size-8" />
              <div className="flex flex-col items-center sm:items-start">
                <h4 className="text-ebony-clay font-semibold">تحصیلات</h4>
                <span className="text-ebony-clay text-sm md:text-base">
                  دکترای حقوق{' '}
                  <span className="sr-only sm:not-sr-only">بین الملل</span>
                </span>
              </div>
            </div>
            <div className="bg-zumthor flex w-1/3 flex-col items-center gap-2 rounded-lg px-5 py-3 sm:w-fit sm:flex-row">
              <BriefcaseBusiness className="stroke-blue-ribbon size-6 md:size-8" />
              <div className="flex flex-col items-center sm:items-start">
                <h4 className="text-ebony-clay font-semibold">سابقه کاری</h4>
                <span className="text-ebony-clay text-sm md:text-base">
                  15 سال تجربه
                </span>
              </div>
            </div>
            <div className="bg-zumthor flex w-1/3 flex-col items-center gap-2 rounded-lg px-5 py-3 sm:w-fit sm:flex-row">
              <Trophy className="stroke-blue-ribbon size-6 md:size-8" />
              <div className="flex flex-col items-center sm:items-start">
                <h4 className="text-ebony-clay font-semibold">پرونده موفق</h4>
                <span className="text-ebony-clay text-sm md:text-base">
                  500 پرونده{' '}
                  <span className="sr-only sm:not-sr-only">موفق</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
