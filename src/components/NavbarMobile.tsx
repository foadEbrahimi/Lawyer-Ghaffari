'use client'
import { AlignLeft, X } from 'lucide-react'
import React, { useState } from 'react'

export default function NavbarMobile() {
  const [open, setOpen] = useState(false)
  return (
    <div className="md:hidden">
      <AlignLeft
        onClick={() => setOpen(true)}
        className="h-7 w-7 cursor-pointer md:hidden"
      />
      <div
        className={`fixed ${open ? 'top-0 right-0 z-10 min-h-screen w-full scale-100 rounded-none transition-all duration-300' : 'top-[50%] right-[50%] h-20 w-20 translate-x-[50%] -translate-y-[50%] scale-50 opacity-0 transition-all duration-300'} bg-persian-blue flex flex-col px-5 py-3.5`}
      >
        <X
          onClick={() => setOpen(false)}
          className="mt-3 h-7 w-7 cursor-pointer self-end text-white"
        />

        <div className="mt-10 flex flex-col">
          <ul className="space-y-3 text-xl text-white [&>*]:py-2 [&>*]:transition-all [&>*]:duration-300 [&>*]:hover:border-r-4 [&>*]:hover:border-white [&>*]:hover:pr-4">
            <li onClick={() => setOpen(false)}>
              <a href="#">خانه</a>
            </li>
            <li onClick={() => setOpen(false)}>
              <a href="#biography">بیوگرافی</a>
            </li>
            <li onClick={() => setOpen(false)}>
              <a href="#services">خدمات حقوقی</a>
            </li>
            <li onClick={() => setOpen(false)}>
              <a href="#successful-cases">پرونده های موفق</a>
            </li>
            <li onClick={() => setOpen(false)}>
              <a href="#contact">راه های ارتباط</a>
            </li>
          </ul>
          <button className="text-persian-blue mt-5 cursor-pointer rounded-full bg-white px-6 py-2 font-bold transition-all duration-300 hover:scale-105">
            مشاوره رایگان
          </button>
        </div>
      </div>
    </div>
  )
}
