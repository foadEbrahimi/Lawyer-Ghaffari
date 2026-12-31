import { MapPin, Phone, Mail } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Footer({ en }: { en: boolean }) {
  return (
    <footer
      id="footer"
      className="border-outline-variant/30 bg-surface-container-low mt-20 border-t"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Column 1: Brand Identity */}
          <div className="space-y-6 md:col-span-4">
            <div className="h-16 w-auto">
              <Image
                unoptimized
                width={64}
                height={64}
                alt={en ? 'Marzieh Ghaffari logo' : 'لوگو مرضیه غفاری'}
                src="/images/mg.svg"
                className="h-full w-auto object-contain"
              />
            </div>
            <h3 className="text-on-surface text-[32px] leading-[44px] font-semibold">
              {en ? 'Marzieh Ghaffari' : 'مرضیه غفاری'}
            </h3>
            <p className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
              {en
                ? 'Legal advice and representation grounded in current law and a commitment to justice, even in complex cases.'
                : 'ارائه خدمات حقوقی تخصصی با تکیه بر دانش روز و تعهد به عدالت. همراه شما در پیچیده‌ترین پرونده‌های قضایی.'}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2">
            <h4 className="text-on-surface mb-6 text-[20px] leading-[28px] font-semibold">
              {en ? 'Quick links' : 'دسترسی سریع'}
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href={en ? '/en' : '/'}
                  className="text-on-surface-variant hover:text-secondary text-[16px] leading-[26px] font-normal transition-colors"
                >
                  {en ? 'Home' : 'خانه'}
                </Link>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-on-surface-variant hover:text-secondary text-[16px] leading-[26px] font-normal transition-colors"
                >
                  {en ? 'Legal services' : 'خدمات حقوقی'}
                </a>
              </li>
              <li>
                <a
                  href="#biography"
                  className="text-on-surface-variant hover:text-secondary text-[16px] leading-[26px] font-normal transition-colors"
                >
                  {en ? 'About' : 'درباره ما'}
                </a>
              </li>
              <li>
                <a
                  href="#success-cases"
                  className="text-on-surface-variant hover:text-secondary text-[16px] leading-[26px] font-normal transition-colors"
                >
                  {en ? 'Selected cases' : 'پرونده‌های موفق'}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="md:col-span-3">
            <h4 className="text-on-surface mb-6 text-[20px] leading-[28px] font-semibold">
              {en ? 'Contact details' : 'اطلاعات تماس'}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-secondary text-xl" />
                <span className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
                  {en
                    ? 'No. 15, above the notary office, next to Bank Keshavarzi, Shaghayegh Square, end of Dardasht Street, Resalat Square, Tehran'
                    : 'تهران، میدان رسالت انتهای دردشت میدان شقایق جنب بانک کشاورزی پلاک ۱۵ طبقه فوقانی دفترخانه'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-secondary text-xl" />
                <a
                  href="tel:+982177935324"
                  dir="ltr"
                  className="text-on-surface-variant text-[16px] leading-[26px] font-normal"
                >
                  +982177935324
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-secondary text-xl" />
                <span className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
                  Info@marziehghafari.com
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Working Hours */}
          <div className="md:col-span-3">
            <h4 className="text-on-surface mb-6 text-[20px] leading-[28px] font-semibold">
              {en ? 'Office hours' : 'ساعات کاری'}
            </h4>
            <div className="border-outline-variant/20 office-hours rounded border p-4">
              <p className="text-on-surface-variant mb-2 text-[16px] leading-[26px] font-normal">
                {en ? 'Saturday to Wednesday' : 'شنبه تا چهارشنبه:'}
              </p>
              <p className="text-on-surface text-[20px] leading-[28px] font-semibold">
                {en ? '9 am to 4 pm' : '۹ صبح تا ۴ عصر'}
              </p>
              <div className="bg-outline-variant/30 my-3 h-px"></div>
              <p className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
                {en
                  ? 'Thursdays by appointment'
                  : 'پنجشنبه‌ها با تعیین وقت قبلی'}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-outline-variant/20 mt-16 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
          <p className="text-on-surface-variant text-[13px] opacity-80">
            © {new Date().getFullYear()}{' '}
            {en
              ? 'Marzieh Ghaffari Law Office. All rights reserved.'
              : 'تمامی حقوق برای دفتر حقوقی مرضیه غفاری محفوظ است.'}
          </p>
          <p className="text-on-surface-variant text-[13px] opacity-80">
            {en ? 'Design and development by' : 'طراحی و توسعه توسط'}{' '}
            <a
              href="https://foad-ebrahimi.ir"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary transition-colors hover:underline"
            >
              {en ? 'Foad Ebrahimi' : 'فؤاد ابراهیمی'}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
