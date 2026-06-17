import {
  Building,
  Briefcase,
  Users,
  Gavel,
} from 'lucide-react'

export default function Services() {
  return (
    <section
      id="services"
      className="bg-surface-bright scroll-mt-5 py-20"
      aria-label="خدمات حقوقی"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-[32px] font-semibold leading-[44px] text-on-surface">
            حوزه‌های تخصص
          </h2>
          <div className="mx-auto h-px w-24 bg-secondary"></div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Real Estate */}
          <div className="group relative overflow-hidden rounded border border-outline-variant/30 bg-surface-container-lowest p-8 transition-colors hover:border-secondary md:col-span-6">
            <div className="absolute top-0 right-0 h-full w-2 origin-top scale-y-0 bg-secondary transition-transform group-hover:scale-y-100"></div>
            <Building className="mb-4 block text-3xl text-secondary" />
            <h3 className="mb-3 text-[20px] font-semibold leading-[28px] text-on-surface">
              دعاوی ملکی
            </h3>
            <p className="mb-4 text-[16px] font-normal leading-[26px] text-on-surface-variant">
              مشاوره تخصصی در کلیه مراحل خرید و فروش ملک و حل و فصل اختلافات
              ملکی.
            </p>
            <ul className="space-y-2 border-t border-outline-variant/20 pt-4">
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                الزام به تنظیم سند رسمی
              </li>
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                خلع ید و رفع تصرف عدوانی
              </li>
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                دعاوی شهرداری و کمیسیون ماده ۱۰۰
              </li>
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                قراردادهای مشارکت در ساخت
              </li>
            </ul>
          </div>

          {/* Commercial */}
          <div className="group relative overflow-hidden rounded border border-outline-variant/30 bg-surface-container-lowest p-8 transition-colors hover:border-secondary md:col-span-6">
            <div className="absolute top-0 right-0 h-full w-2 origin-top scale-y-0 bg-secondary transition-transform group-hover:scale-y-100"></div>
            <Briefcase className="mb-4 block text-3xl text-secondary" />
            <h3 className="mb-3 text-[20px] font-semibold leading-[28px] text-on-surface">
              دعاوی تجاری و قراردادها
            </h3>
            <p className="mb-4 text-[16px] font-normal leading-[26px] text-on-surface-variant">
              همراهی حقوقی شرکت‌ها در مسیر رشد و توسعه و مدیریت ریسک‌های
              قراردادی.
            </p>
            <ul className="space-y-2 border-t border-outline-variant/20 pt-4">
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                تنظیم قراردادهای تجاری و بین‌المللی
              </li>
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                دعاوی ورشکستگی و تصفیه
              </li>
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                داوری در اختلافات بازرگانی
              </li>
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                وصول مطالبات اسناد تجاری
              </li>
            </ul>
          </div>

          {/* Family */}
          <div className="group relative overflow-hidden rounded border border-outline-variant/30 bg-surface-container-lowest p-8 transition-colors hover:border-secondary md:col-span-4">
            <div className="absolute top-0 right-0 h-full w-2 origin-top scale-y-0 bg-secondary transition-transform group-hover:scale-y-100"></div>
            <Users className="mb-4 block text-3xl text-secondary" />
            <h3 className="mb-3 text-[20px] font-semibold leading-[28px] text-on-surface">
              دعاوی خانواده
            </h3>
            <p className="mb-4 text-[16px] font-normal leading-[26px] text-on-surface-variant">
              با رویکردی محترمانه و مصلحت‌آمیز برای حفظ حقوق طرفین در بحران‌های
              خانوادگی.
            </p>
            <ul className="space-y-2 border-t border-outline-variant/20 pt-4">
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                طلاق توافقی و یک‌جانبه
              </li>
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                مطالبه مهریه و نفقه
              </li>
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                حضانت و ملاقات فرزندان
              </li>
              <li className="flex items-center text-sm text-on-surface-variant">
                <span className="ml-2 text-xs text-secondary">●</span>
                انحصار وراثت و تقسیم ترکه
              </li>
            </ul>
          </div>

          {/* Criminal */}
          <div className="group relative flex flex-col justify-center overflow-hidden rounded border border-outline-variant/30 bg-surface-container-lowest p-8 transition-colors hover:border-secondary md:col-span-8">
            <div className="absolute top-0 right-0 h-full w-2 origin-top scale-y-0 bg-secondary transition-transform group-hover:scale-y-100"></div>
            <Gavel className="mb-4 block text-3xl text-secondary" />
            <h3 className="mb-3 text-[20px] font-semibold leading-[28px] text-on-surface">
              حقوق کیفری
            </h3>
            <p className="mb-4 text-[16px] font-normal leading-[26px] text-on-surface-variant">
              تحلیل دقیق پرونده بر اساس مستندات و رویه قضایی برای دفاع قاطع در
              محاکم.
            </p>
            <div className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-outline-variant/20 pt-4 sm:grid-cols-2">
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-on-surface-variant">
                  <span className="ml-2 text-xs text-secondary">●</span>
                  دعاوی کلاهبرداری و جعل
                </li>
                <li className="flex items-center text-sm text-on-surface-variant">
                  <span className="ml-2 text-xs text-secondary">●</span>
                  خیانت در امانت و سرقت
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-on-surface-variant">
                  <span className="ml-2 text-xs text-secondary">●</span>
                  جرایم رایانه‌ای و سایبری
                </li>
                <li className="flex items-center text-sm text-on-surface-variant">
                  <span className="ml-2 text-xs text-secondary">●</span>
                  جرایم اقتصادی و قاچاق
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
