import { MapPin, Phone, Clock, Mail } from 'lucide-react'
import SendForm from './SendForm'

export default function Contact({ en }: { en: boolean }) {
  return (
    <section
      id="contact"
      className="bg-surface scroll-mt-5 py-20"
      aria-label={en ? 'Contact details' : 'راه‌های ارتباطی'}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Contact Info */}
          <div className="md:col-span-5">
            <h2 className="text-primary mb-8 text-[32px] leading-[44px] font-semibold">
              {en ? 'Contact' : 'ارتباط با ما'}
            </h2>
            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="text-secondary me-4 text-3xl" />
                <div>
                  <h4 className="text-on-surface mb-1 text-[20px] leading-[28px] font-semibold">
                    {en ? 'Address' : 'آدرس'}
                  </h4>
                  <p className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
                    {en
                      ? 'No. 15, above the notary office, next to Bank Keshavarzi, Shaghayegh Square, end of Dardasht Street, Resalat Square, Tehran'
                      : 'تهران، میدان رسالت انتهای دردشت میدان شقایق جنب بانک کشاورزی پلاک ۱۵ طبقه فوقانی دفترخانه'}
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="text-secondary me-4 text-3xl" />
                <div>
                  <h4 className="text-on-surface mb-1 text-[20px] leading-[28px] font-semibold">
                    {en ? 'Phone' : 'تلفن ها'}
                  </h4>
                  <div className="flex flex-col">
                    <a
                      href="tel:+982177935324"
                      dir="ltr"
                      className="text-on-surface-variant text-[16px] leading-[26px] font-normal"
                    >
                      +982177935324
                    </a>
                    <a
                      href="tel:+989122409217"
                      dir="ltr"
                      className="text-on-surface-variant text-[16px] leading-[26px] font-normal"
                    >
                      +989122409217
                    </a>
                    <a
                      href="tel:+4915906105113"
                      dir="ltr"
                      className="text-on-surface-variant text-[16px] leading-[26px] font-normal"
                    >
                      +4915906105113
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="text-secondary me-4 text-3xl" />
                <div>
                  <h4 className="text-on-surface mb-1 text-[20px] leading-[28px] font-semibold">
                    {en ? 'Office hours' : 'ساعات کاری'}
                  </h4>
                  <p className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
                    {en
                      ? 'Saturday to Wednesday, 9 am to 4 pm'
                      : 'شنبه تا چهارشنبه: ۹ صبح تا ۴ عصر'}
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="text-secondary me-4 text-3xl" />
                <div>
                  <h4 className="text-on-surface mb-1 text-[20px] leading-[28px] font-semibold">
                    {en ? 'Email' : 'ایمیل'}
                  </h4>
                  <p className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
                    <a href="mailto:Info@marziehghafari.com">
                      Info@marziehghafari.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Contact Form */}
          <div className="min-w-0 md:col-span-7">
            <SendForm en={en} />
          </div>
        </div>
      </div>
    </section>
  )
}
