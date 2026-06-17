import { MapPin, Phone, Clock, Mail } from 'lucide-react'
import SendForm from './SendForm'

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-surface scroll-mt-5 py-20"
      aria-label="راه‌های ارتباطی"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Contact Info */}
          <div className="md:col-span-5">
            <h2 className="text-primary mb-8 text-[32px] leading-[44px] font-semibold">
              ارتباط با ما
            </h2>
            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="text-secondary ml-4 text-3xl" />
                <div>
                  <h4 className="text-on-surface mb-1 text-[20px] leading-[28px] font-semibold">
                    آدرس
                  </h4>
                  <p className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
                    تهران، میدان رسالت انتهای دردشت میدان شقایق جنب بانک کشاورزی
                    پلاک ۱۵ طبقه فوقانی دفترخانه
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="text-secondary ml-4 text-3xl" />
                <div>
                  <h4 className="text-on-surface mb-1 text-[20px] leading-[28px] font-semibold">
                    تلفن ها
                  </h4>
                  <div className="flex flex-col">
                    <a
                      href="tel:+9802177935324"
                      dir="ltr"
                      className="text-on-surface-variant text-[16px] leading-[26px] font-normal"
                    >
                      +9802177935324
                    </a>
                    <a
                      href="tel:+989122409217"
                      dir="ltr"
                      className="text-on-surface-variant text-[16px] leading-[26px] font-normal"
                    >
                      +989122409217
                    </a>
                    <a
                      href="tel:+49015906105113"
                      dir="ltr"
                      className="text-on-surface-variant text-[16px] leading-[26px] font-normal"
                    >
                      +49015906105113
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="text-secondary ml-4 text-3xl" />
                <div>
                  <h4 className="text-on-surface mb-1 text-[20px] leading-[28px] font-semibold">
                    ساعات کاری
                  </h4>
                  <p className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
                    شنبه تا چهارشنبه: ۹ صبح تا 4 عصر
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="text-secondary ml-4 text-3xl" />
                <div>
                  <h4 className="text-on-surface mb-1 text-[20px] leading-[28px] font-semibold">
                    ایمیل
                  </h4>
                  <p className="text-on-surface-variant text-[16px] leading-[26px] font-normal">
                    Info@marziehghafari.com
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Contact Form */}
          <div className="border-outline-variant/20 bg-surface-container-low rounded border p-8 md:col-span-7">
            <SendForm />
          </div>
        </div>
      </div>
    </section>
  )
}
