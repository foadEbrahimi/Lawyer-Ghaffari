import { CheckCircle, ArrowLeft } from 'lucide-react'
import Image from 'next/image'

export default function Biography() {
  return (
    <section
      id="biography"
      className="border-outline-variant/20 bg-surface scroll-mt-5 border-y py-20"
      aria-label="بیوگرافی وکیل"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <div className="border-outline-variant/30 bg-surface-container-low aspect-[3/4] overflow-hidden rounded border">
              <Image
                unoptimized
                loading="lazy"
                src="/images/lawyer.webp"
                alt="تصویر دکتر مرضیه غفاری وکیل پایه یک دادگستری"
                fill
                className="object-cover object-center transition-all duration-700"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <h2 className="text-on-surface mb-2 text-[32px] leading-[44px] font-semibold">
              مرضیه غفاری
            </h2>
            <p className="text-secondary mb-6 text-[20px] leading-[28px] font-semibold">
              وکیل پایه یک دادگستری و مشاور حقوقی
            </p>
            <p className="text-on-surface-variant mb-6 text-[18px] leading-[30px] font-normal">
              با اتکا به دانش عمیق حقوقی و سال‌ها تجربه موفق در محاکم دادگستری،
              هدف ما ارائه راهکارهای عملی و دفاع قاطع از حقوق موکلین است. تخصص
              اصلی من در تحلیل پرونده‌های پیچیده و تدوین لوایح مستدل و مستند
              است.
            </p>
            <ul className="mb-8 space-y-4">
              <li className="flex items-start">
                <CheckCircle className="text-secondary mt-1 ml-3 text-sm" />
                <span className="text-on-surface text-[16px] leading-[26px] font-normal">
                  عضو رسمی کانون وکلای دادگستری مرکز
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-secondary mt-1 ml-3 text-sm" />
                <span className="text-on-surface text-[16px] leading-[26px] font-normal">
                  دارای مدرک کارشناسی ارشد حقوق خصوصی
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-secondary mt-1 ml-3 text-sm" />
                <span className="text-on-surface text-[16px] leading-[26px] font-normal">
                  متخصص در تنظیم قراردادهای تجاری و لوایح دفاعیه
                </span>
              </li>
            </ul>
            <a
              href="#contact"
              className="border-primary text-primary hover:border-secondary hover:text-secondary inline-flex items-center border-b pb-1 text-[13px] font-semibold tracking-wider uppercase transition-colors"
            >
              مشاهده رزومه کامل
              <ArrowLeft className="mr-2 text-sm" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
