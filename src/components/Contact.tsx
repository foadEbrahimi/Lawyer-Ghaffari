import {
  Send,
  Linkedin,
  MapPin,
  PhoneCall,
  Mail,
  Instagram,
} from 'lucide-react'

export default function Contact() {
  return (
    <section
      id="contact"
      className="flex min-h-screen flex-col items-center justify-center px-5 py-10 md:px-10 lg:px-14 xl:px-16 2xl:px-36"
      aria-label="راه‌های ارتباطی"
    >
      <span className="text-persian-blue bg-pattents-blue mb-4 rounded-full px-5 py-2 text-sm font-medium">
        راه‌های ارتباطی
      </span>
      <h2 className="text-persian-blue border-dodger-blue mb-10 rounded-lg border-b-4 pb-2 text-3xl font-bold xl:mb-14">
        ارتباط با من
      </h2>
      <div className="flex w-full flex-col items-center gap-8 sm:flex-row">
        <article className="flex h-[16rem] w-full flex-col items-center rounded-xl border border-black/5 p-3 py-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:w-1/3">
          <div className="bg-blue-ribbon flex min-h-16 min-w-16 items-center justify-center rounded-full">
            <MapPin className="size-8 text-white" />
          </div>
          <h3 className="text-persian-blue mt-4 text-2xl font-bold">
            آدرس دفتر
          </h3>
          <p className="mt-3 text-center leading-relaxed font-medium text-gray-600">
            تهران، میدان رسالت انتهای دردشت میدان شقایق جنب بانک کشاورزی پلاک ۱۵
            طبقه فوقانی دفترخانه
          </p>
        </article>
        <article className="flex h-[16rem] w-full flex-col items-center rounded-xl border border-black/5 p-3 py-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:w-1/3">
          <div className="bg-blue-ribbon flex h-16 w-16 items-center justify-center rounded-full">
            <PhoneCall className="size-8 text-white" />
          </div>
          <h3 className="text-persian-blue mt-4 text-2xl font-bold">
            شماره تماس
          </h3>
          <span dir="ltr" className="mt-3 font-medium text-gray-600">
            +9802177935324
          </span>
          <span dir="ltr" className="font-medium text-gray-600">
            +989122409217
          </span>
          <span dir="ltr" className="font-medium text-gray-600">
            +49015906105113
          </span>
        </article>
        <article className="flex h-[16rem] w-full flex-col items-center rounded-xl border border-black/5 p-3 py-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:w-1/3">
          <div className="bg-blue-ribbon flex min-h-16 min-w-16 items-center justify-center rounded-full">
            <Mail className="size-8 text-white" />
          </div>
          <h3 className="text-persian-blue mt-4 text-2xl font-bold">ایمیل</h3>
          <span className="mt-3 font-medium text-gray-600">
            info@lawyer-example.com
          </span>
          <span className="mt-1 font-medium text-gray-600">
            info@lawyer-example.com
          </span>
        </article>
      </div>
      <div className="mt-10 flex w-full flex-col gap-10 md:flex-row">
        <article className="w-full rounded-xl bg-white px-10 py-7 shadow-lg md:w-7/12">
          <h3 className="text-persian-blue text-2xl font-bold">ارسال پیام</h3>
          <form className="mt-5 flex w-full flex-col gap-4">
            <div className="flex items-center gap-5">
              <div className="flex w-1/2 flex-col gap-2">
                <label htmlFor="name" className="text-lg">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  className="rounded-lg border border-black/20 p-2 outline-none focus:ring focus:ring-blue-700"
                  id="name"
                />
              </div>
              <div className="flex w-1/2 flex-col gap-2">
                <label htmlFor="phoneNumber" className="text-lg">
                  شماره تماس
                </label>
                <input
                  type="number"
                  className="rounded-lg border border-black/20 p-2 outline-none focus:ring focus:ring-blue-700"
                  id="phoneNumber"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="topic">موضوع</label>
              <input
                id="topic"
                type="text"
                className="rounded-lg border border-black/20 p-2 outline-none focus:ring focus:ring-blue-700"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message">پیام</label>
              <textarea
                id="message"
                className="max-h-[9rem] min-h-[7rem] rounded-lg border border-black/20 p-2 outline-none focus:ring focus:ring-blue-700"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-ribbon hover:bg-persian-blue mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg p-3 text-white transition-all duration-300 hover:scale-105"
            >
              <Send />
              ارسال پیام
            </button>
          </form>
        </article>
        <div className="flex w-full flex-col gap-5 md:w-5/12">
          <article className="h-fit w-full rounded-xl bg-white px-4 py-9 shadow-lg md:px-6">
            <h3 className="text-blue-ribbon text-2xl font-bold">ساعت کاری</h3>
            <div className="mt-3 flex items-center justify-between rounded-lg bg-[#F9FAFB] py-2">
              <span className="px-4 py-2 text-lg font-medium">
                شنبه تا چهارشنبه
              </span>
              <span className="text-blue-ribbon px-4 py-2 font-medium">
                9 صبح تا 4 بعد از ظهر
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-lg bg-[#FEF2F2] py-2">
              <span className="px-4 py-2 text-lg font-medium">جمعه</span>
              <span className="px-4 py-2 font-medium text-[#DC2626]">
                تعطیل
              </span>
            </div>
          </article>
          <article className="h-fit w-full rounded-xl bg-white px-4 py-9 shadow-lg md:px-6">
            <h3 className="text-blue-ribbon text-2xl font-bold">
              شبکه‌های اجتماعی
            </h3>
            <div className="mt-4 grid grid-cols-2 items-center gap-5">
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-50 p-4 transition-colors hover:bg-blue-100"
              >
                <Send className="text-blue-600" />
                <span className="font-medium text-blue-600">تلگرام</span>
              </a>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-pink-50 p-4 transition-colors hover:bg-pink-100"
              >
                <Instagram className="text-pink-600" />
                <span className="font-medium text-pink-600">اینستاگرام</span>
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-50 p-4 transition-colors hover:bg-blue-100"
              >
                <Linkedin className="text-blue-700" />
                <span className="text-blue-ribbon font-medium">لینکدین</span>
              </a>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-50 p-4 transition-colors hover:bg-green-100"
              >
                <svg
                  aria-hidden="true"
                  className="h-6 w-6 text-green-600"
                  focusable="false"
                  data-prefix="fab"
                  data-icon="whatsapp"
                  role="img"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                >
                  <path
                    fill="currentColor"
                    d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
                  ></path>
                </svg>
                <span className="font-medium text-green-600">واتساپ</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
