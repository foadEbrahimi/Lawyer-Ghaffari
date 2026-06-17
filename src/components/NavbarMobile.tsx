'use client'
import { Menu, X } from 'lucide-react'
import React, { useState } from 'react'
import Link from 'next/link'

export default function NavbarMobile() {
  const [open, setOpen] = useState(false)
  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(true)}
        className="text-primary"
        aria-label="باز کردن منو"
      >
        <Menu className="h-7 w-7" />
      </button>
      <div
        className={`fixed ${open ? 'top-0 right-0 z-50 min-h-screen w-full scale-100 rounded-none transition-all duration-300' : 'top-[50%] right-[50%] h-20 w-20 translate-x-[50%] -translate-y-[50%] scale-50 opacity-0 transition-all duration-300'} bg-surface flex flex-col px-5 py-3.5`}
      >
        <button
          onClick={() => setOpen(false)}
          className="mt-3 h-7 w-7 cursor-pointer self-end text-primary"
          aria-label="بستن منو"
        >
          <X />
        </button>

        <div className="mt-10 flex flex-col">
          <ul className="space-y-3 text-xl text-primary [&>*]:py-2 [&>*]:transition-all [&>*]:duration-300 [&>*]:hover:border-r-4 [&>*]:hover:border-secondary [&>*]:hover:pr-4">
            <li onClick={() => setOpen(false)}>
              <Link href="/">خانه</Link>
            </li>
            <li onClick={() => setOpen(false)}>
              <a href="#services">خدمات حقوقی</a>
            </li>
            <li onClick={() => setOpen(false)}>
              <a href="#biography">درباره ما</a>
            </li>
            <li onClick={() => setOpen(false)}>
              <a href="#success-cases">پرونده‌های موفق</a>
            </li>
            <li onClick={() => setOpen(false)}>
              <a href="#contact">تماس</a>
            </li>
          </ul>
          <button className="mt-5 cursor-pointer rounded bg-secondary px-6 py-2 font-bold text-on-secondary transition-all duration-300 hover:scale-105">
            درخواست مشاوره
          </button>
        </div>
      </div>
    </div>
  )
}
