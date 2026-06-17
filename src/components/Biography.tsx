import { CheckCircle, ArrowLeft } from 'lucide-react'
import Image from 'next/image'

export default function Biography() {
  return (
    <section
      id="biography"
      className="border-y scroll-mt-5 border-outline-variant/20 bg-surface py-20"
      aria-label="بیوگرافی وکیل"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <div className="aspect-[3/4] overflow-hidden rounded border border-outline-variant/30 bg-surface-container-low">
              <Image
                unoptimized
                loading="lazy"
                src="/images/biography-lawyer.png"
                alt="تصویر دکتر مرضیه غفاری وکیل پایه یک دادگستری"
                fill
                className="object-cover object-center grayscale transition-all duration-700 hover:grayscale-0"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-24 w-24 border-r border-t border-outline-variant/30 bg-surface-container md:block"></div>
          </div>
          <div className="md:col-span-7">
            <h2 className="mb-2 text-[32px] font-semibold leading-[44px] text-on-surface">
              مرضیه غفاری
            </h2>
            <p className="mb-6 text-[20px] font-semibold leading-[28px] text-secondary">
              وکیل پایه یک دادگستری و مشاور حقوقی
            </p>
            <p className="mb-6 text-[18px] font-normal leading-[30px] text-on-surface-variant">
              با اتکا به دانش عمیق حقوقی و سال‌ها تجربه موفق در محاکم دادگستری،
              هدف ما ارائه راهکارهای عملی و دفاع قاطع از حقوق موکلین است. تخصص
              اصلی من در تحلیل پرونده‌های پیچیده و تدوین لوایح مستدل و مستند است.
            </p>
            <ul className="mb-8 space-y-4">
              <li className="flex items-start">
                <CheckCircle className="ml-3 mt-1 text-sm text-secondary" />
                <span className="text-[16px] font-normal leading-[26px] text-on-surface">
                  عضو رسمی کانون وکلای دادگستری مرکز
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="ml-3 mt-1 text-sm text-secondary" />
                <span className="text-[16px] font-normal leading-[26px] text-on-surface">
                  دارای مدرک کارشناسی ارشد حقوق خصوصی
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="ml-3 mt-1 text-sm text-secondary" />
                <span className="text-[16px] font-normal leading-[26px] text-on-surface">
                  متخصص در تنظیم قراردادهای تجاری و لوایح دفاعیه
                </span>
              </li>
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center border-b border-primary pb-1 text-[13px] font-semibold uppercase tracking-wider text-primary transition-colors hover:border-secondary hover:text-secondary"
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
