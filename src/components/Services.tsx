import { BookUser, Check, Scale } from 'lucide-react'

export default function Services() {
  return (
    <section
      id="services"
      className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-5 py-10 md:px-10 lg:px-14 xl:px-16 2xl:px-36"
      aria-label="خدمات حقوقی"
    >
      <span className="text-persian-blue bg-pattents-blue mb-4 rounded-full px-5 py-2 text-sm font-medium">
        خدمات تخصصی
      </span>
      <h2 className="text-persian-blue border-dodger-blue mb-4 rounded-lg border-b-4 pb-2 text-3xl font-bold">
        خدمات حقوقی
      </h2>
      <div className="mt-10 flex w-full flex-col items-center justify-center gap-6 sm:flex-row">
        <article className="group flex h-full max-w-[350px] flex-col items-center rounded-2xl border border-black/5 px-4 py-7 shadow-lg transition-all duration-300 hover:shadow-2xl">
          <div className="mb-6 w-fit rounded-xl bg-gradient-to-tr from-[#2A6DFC] to-[#1A4FF2] p-5 transition-all duration-300 group-hover:scale-110">
            <Scale className="size-9 text-white" />
          </div>
          <h3 className="text-persian-blue mb-4 text-2xl font-bold">
            خدمات حقوقی
          </h3>
          <p className="mb-6 max-w-[350px] text-center text-[#4B5563]">
            ارائه مشاوره و خدمات حقوقی در زمینه‌های مختلف شامل حقوق تجاری،
            قراردادها، املاک و دعاوی حقوقی عمومی
          </p>
          <ul className="text-oxford-blue mb-8 space-y-3 self-start text-[14px] font-normal md:text-base">
            <li className="flex items-center gap-2">
              <Check className="text-dodger-blue size-6" />
              تنظیم و بررسی قراردادها
            </li>
            <li className="flex items-center gap-2">
              <Check className="text-dodger-blue size-6" />
              مشاوره حقوق تجاری
            </li>
            <li className="flex items-center gap-2">
              <Check className="text-dodger-blue size-6" />
              دعاوی املاک و مستغلات
            </li>
            <li className="flex items-center gap-2">
              <Check className="text-dodger-blue size-6" />
              حقوق کار و بیمه
            </li>
          </ul>
          <a
            href="#contact"
            className="hover:bg-persian-blue flex w-full cursor-pointer items-center justify-center rounded-lg bg-[#1A4FF2] py-2.5 font-medium text-white transition-all duration-300"
          >
            مشاوره رایگان
          </a>
        </article>
        <article className="group flex h-full max-w-[350px] flex-col items-center rounded-2xl border border-black/5 px-4 py-7 shadow-lg transition-all duration-300 hover:shadow-2xl">
          <div className="mb-6 w-fit rounded-xl bg-gradient-to-tr from-[#22C55E] to-[#16A34A] p-5 transition-all duration-300 group-hover:scale-110">
            <BookUser className="size-9 text-white" />
          </div>
          <h3 className="mb-4 text-2xl font-bold text-[#166534]">
            حقوق خانواده
          </h3>
          <p className="mb-6 max-w-[350px] text-center text-[#4B5563]">
            تخصص در امور خانوادگی شامل طلاق، حضانت، نفقه، مهریه و سایر مسائل
            مربوط به روابط خانوادگی با رویکرد حساس و دلسوزانه
          </p>
          <ul className="text-oxford-blue mb-8 space-y-3 self-start text-[14px] font-normal md:text-base">
            <li className="flex items-center gap-2">
              <Check className="size-6 text-[#22C55E]" />
              دعاوی طلاق و خلع
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-6 text-[#22C55E]" />
              حضانت و ملاقات فرزندان
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-6 text-[#22C55E]" />
              نفقه و مهریه
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-6 text-[#22C55E]" />
              تقسیم اموال مشترک
            </li>
          </ul>
          <a
            href="#contact"
            className="flex w-full cursor-pointer items-center justify-center rounded-lg bg-[#16A34A] py-2.5 font-medium text-white transition-all duration-300 hover:bg-[#15803D]"
          >
            مشاوره محرمانه
          </a>
        </article>
        <article className="group flex h-full max-w-[350px] flex-col items-center rounded-2xl border border-black/5 px-4 py-7 shadow-lg transition-all duration-300 hover:shadow-2xl">
          <div className="mb-6 w-fit rounded-xl bg-gradient-to-tr from-[#EF4444] to-[#DC2626] p-5 transition-all duration-300 group-hover:scale-110">
            <BookUser className="size-9 text-white" />
          </div>
          <h3 className="mb-4 text-2xl font-bold text-[#991B1B]">
            دعاوی کیفری
          </h3>
          <p className="mb-6 max-w-[350px] text-center text-[#4B5563]">
            دفاع قوی و حرفه‌ای از متهمان در پرونده‌های کیفری، جرایم مالی و
            اقتصادی با تجربه گسترده در دادگاه‌های کیفری
          </p>
          <ul className="text-oxford-blue mb-8 space-y-3 self-start text-[14px] font-normal md:text-base">
            <li className="flex items-center gap-2">
              <Check className="size-6 text-[#EF4444]" />
              دفاع در جرایم مالی
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-6 text-[#EF4444]" />
              پرونده‌های اقتصادی
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-6 text-[#EF4444]" />
              جرایم رایانه‌ای
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-6 text-[#EF4444]" />
              وثیقه و آزادی موقت
            </li>
          </ul>
          <a
            href="#contact"
            className="flex w-full cursor-pointer items-center justify-center rounded-lg bg-[#DC2626] py-2.5 font-medium text-white transition-all duration-300 hover:bg-[#B91C1C]"
          >
            مشاوره فوری
          </a>
        </article>
      </div>
    </section>
  )
}
