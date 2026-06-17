'use client'
import { useRef, useState } from 'react'

import emailjs from '@emailjs/browser'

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
      className="space-y-6 scroll-mt-5"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="user_name"
            className="mb-2 block text-[13px] font-semibold uppercase tracking-wider text-on-surface-variant"
          >
            نام و نام خانوادگی
          </label>
          <input
            required
            type="text"
            className="w-full rounded border border-outline-variant bg-surface-container-lowest p-3 outline-none transition-colors focus:border-secondary"
            id="user_name"
            name="user_name"
          />
        </div>
        <div>
          <label
            htmlFor="user_phone"
            className="mb-2 block text-[13px] font-semibold uppercase tracking-wider text-on-surface-variant"
          >
            ایمیل یا شماره تماس
          </label>
          <input
            required
            type="text"
            className="w-full rounded border border-outline-variant bg-surface-container-lowest p-3 outline-none transition-colors focus:border-secondary"
            id="user_phone"
            name="user_phone"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-[13px] font-semibold uppercase tracking-wider text-on-surface-variant"
        >
          پیام شما
        </label>
        <textarea
          required
          id="message"
          name="message"
          rows={4}
          className="w-full rounded border border-outline-variant bg-surface-container-lowest p-3 outline-none transition-colors focus:border-secondary"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded bg-primary-container py-4 text-[13px] font-semibold uppercase tracking-wider text-on-primary-container transition-colors hover:bg-primary hover:text-on-primary"
      >
        ارسال پیام
      </button>
      {status && <p className="mt-2 text-secondary">{status}</p>}
    </form>
  )
}
