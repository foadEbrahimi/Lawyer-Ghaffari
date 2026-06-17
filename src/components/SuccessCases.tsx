import {
  Building,
  Users,
  Gavel,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react'

const cases = [
  {
    icon: Building,
    title: 'الزام به تنظیم سند رسمی',
    category: 'دعاوی ملکی',
    duration: '۳ ماه',
    description:
      'موکل مالک یک واحد آپارتمان در منطقه ولنجک بود که فروشنده از تنظیم سند رسمی امتناع می‌کرد. با ارائه قولنامه رسمی و مستندات پرداخت، حکم الزام به تنظیم سند اخذ شد.',
    result: 'حکم قطعی به نفع موکل',
  },
  {
    icon: Users,
    title: 'حضانت فرزند',
    category: 'دعاوی خانواده',
    duration: '۲ ماه',
    description:
      'پس از صدور حکم اولیه حضانت به نفع پدر، با تهیه گزارش مددکاری اجتماعی و اثبات شرایط مساعد مادر، رأی تجدیدنظر نقض و حضانت به مادر واگذار شد.',
    result: 'نقض حکم اولیه',
  },
  {
    icon: Gavel,
    title: 'اقرار به جعل سند',
    category: 'حقوق کیفری',
    duration: '۴ ماه',
    description:
      'موکل متهم به جعل اسناد بانکی بود. با بررسی کارشناسی و تطبیق امضاها و همچنین ارائه آلیبی محرز، اتهام مردود اعلام و قرار منع تعقیب صادر شد.',
    result: 'قرار منع تعقیب',
  },
]

export default function SuccessCases() {
  return (
    <section
      id="success-cases"
      className="bg-surface-bright scroll-mt-5 py-20"
      aria-label="پرونده‌های موفق"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-[32px] font-semibold leading-[44px] text-on-surface">
            پرونده‌های موفق
          </h2>
          <div className="mx-auto h-px w-24 bg-secondary"></div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cases.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded border border-outline-variant/30 bg-surface-container-lowest p-6 transition-all duration-300 hover:border-secondary"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-surface-container">
                  <item.icon className="text-secondary" size={20} />
                </div>
                <span className="rounded bg-surface-container px-3 py-1 text-[12px] font-semibold text-on-surface-variant">
                  {item.category}
                </span>
              </div>
              <h3 className="mb-2 text-[18px] font-semibold leading-[28px] text-on-surface">
                {item.title}
              </h3>
              <p className="mb-4 text-[14px] leading-[24px] text-on-surface-variant">
                {item.description}
              </p>
              <div className="flex items-center justify-between border-t border-outline-variant/20 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-secondary" />
                  <span className="text-[13px] font-semibold text-secondary">
                    {item.result}
                  </span>
                </div>
                <span className="text-[12px] text-on-surface-variant">
                  {item.duration}
                </span>
              </div>
              <div className="absolute top-0 right-0 h-full w-2 origin-top scale-y-0 bg-secondary transition-transform duration-300 group-hover:scale-y-100"></div>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded bg-primary-container px-8 py-3 text-[13px] font-semibold uppercase tracking-wider text-on-primary-container transition-all duration-300 hover:bg-primary hover:text-on-primary"
          >
            مشاهده تمام پرونده‌ها
            <ArrowLeft size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
