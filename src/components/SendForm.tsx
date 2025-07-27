'use client'
import { useRef, useState } from 'react'

import emailjs from '@emailjs/browser'

import { Send } from 'lucide-react'

export default function SendForm() {
  const form = useRef<HTMLFormElement | null>(null)
  const [status, setStatus] = useState<string | null>(null)

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!form.current) return

    emailjs
      .sendForm(
        'service_e4p99rd',
        'template_c2p5g54',
        form.current,
        'nU8S4Xlw-Djo7Pefa'
      )

      .then(() => {
        setStatus('پیام با موفقیت ارسال شد!')
        form.current?.reset()
      })
      .catch(() => {
        setStatus('ارسال پیام با خطا مواجه شد!')
      })
  }
  return (
    <form
      onSubmit={sendEmail}
      ref={form}
      className="mt-5 flex w-full flex-col gap-4"
    >
      <div className="flex items-center gap-5">
        <div className="flex w-1/2 flex-col gap-2">
          <label htmlFor="user_name" className="text-lg">
            نام و نام خانوادگی
          </label>
          <input
            required
            type="text"
            className="rounded-lg border border-black/20 p-2 outline-none focus:ring focus:ring-blue-700"
            id="user_name"
            name="user_name"
          />
        </div>
        <div className="flex w-1/2 flex-col gap-2">
          <label htmlFor="user_phone" className="text-lg">
            شماره تماس
          </label>
          <input
            required
            type="number"
            className="rounded-lg border border-black/20 p-2 outline-none focus:ring focus:ring-blue-700"
            id="user_phone"
            name="user_phone"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email">ایمیل شما</label>
        <input
          required
          id="email"
          name="email"
          type="email"
          className="rounded-lg border border-black/20 p-2 outline-none focus:ring focus:ring-blue-700"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="subject">موضوع</label>
        <input
          required
          id="subject"
          name="subject"
          type="text"
          className="rounded-lg border border-black/20 p-2 outline-none focus:ring focus:ring-blue-700"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message">پیام</label>
        <textarea
          required
          id="message"
          name="message"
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
      {status && <p className="mt-2 text-green-600">{status}</p>}
    </form>
  )
}
