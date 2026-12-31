'use client'
import { useRef, useState } from 'react'

import emailjs from '@emailjs/browser'

export default function SendForm({ en }: { en: boolean }) {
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
        setStatus(en ? 'Your message was sent.' : 'پیام با موفقیت ارسال شد!')
        form.current?.reset()
      })
      .catch(() => {
        setStatus(
          en
            ? 'Could not send your message. Please try again.'
            : 'ارسال پیام با خطا مواجه شد!'
        )
      })
  }
  return (
    <form onSubmit={sendEmail} ref={form} className="scroll-mt-5 space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="user_name"
            className="text-on-surface-variant mb-2 block text-[13px] font-semibold tracking-wider uppercase"
          >
            {en ? 'Full name' : 'نام و نام خانوادگی'}
          </label>
          <input
            required
            type="text"
            className="border-outline-variant bg-surface-container-lowest focus:border-secondary w-full rounded border p-3 transition-colors outline-none"
            id="user_name"
            name="user_name"
          />
        </div>
        <div>
          <label
            htmlFor="user_phone"
            className="text-on-surface-variant mb-2 block text-[13px] font-semibold tracking-wider uppercase"
          >
            {en ? 'Email or phone number' : 'ایمیل یا شماره تماس'}
          </label>
          <input
            required
            type="text"
            className="border-outline-variant bg-surface-container-lowest focus:border-secondary w-full rounded border p-3 transition-colors outline-none"
            id="user_phone"
            name="user_phone"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="message"
          className="text-on-surface-variant mb-2 block text-[13px] font-semibold tracking-wider uppercase"
        >
          {en ? 'Your message' : 'پیام شما'}
        </label>
        <textarea
          required
          id="message"
          name="message"
          rows={4}
          className="border-outline-variant bg-surface-container-lowest focus:border-secondary w-full rounded border p-3 transition-colors outline-none"
        />
      </div>
      <button
        type="submit"
        className="bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary w-full rounded py-4 text-[13px] font-semibold tracking-wider uppercase transition-colors"
      >
        {en ? 'Send message' : 'ارسال پیام'}
      </button>
      {status && (
        <p role="status" className="text-secondary mt-2">
          {status}
        </p>
      )}
    </form>
  )
}
