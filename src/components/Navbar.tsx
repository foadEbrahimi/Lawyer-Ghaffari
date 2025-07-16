import Image from 'next/image'
import React from 'react'

import img from '../../public/images/Container.png'
import { AlignLeft } from 'lucide-react'

export default function Navbar() {
  return (
    <div className="bg-WHITE_95 shadow-navbarShadow2 flex items-center justify-between px-5 py-4 md:px-10 lg:px-14 xl:px-16 2xl:px-36">
      <div className="flex items-center gap-3">
        <Image
          alt=""
          src={img}
          className="h-12 w-12 rounded-full bg-blue-600"
        />
        <div className="flex flex-col">
          <span className="text-[#173cde] text-2xl font-bold">
            دفتر وکالت
          </span>
          <span className="text-BLUE_RIBBON text-sm font-medium">
            مرضیه غفاری
          </span>
        </div>
      </div>
      <div className="hidden md:block">
        <ul className="text-OXFORD_BLUE flex items-center gap-10 font-medium [&>*]:cursor-pointer">
          <li className="navbar-item">خانه</li>
          <li className="navbar-item">درباره ما</li>
          <li className="navbar-item">خدمات</li>
          <li className="navbar-item">نمونه کارها</li>
          <li className="navbar-item">ارتباط با ما</li>
        </ul>
      </div>
      <div>
        <button className="hidden cursor-pointer rounded-full bg-gradient-to-r from-blue-500 to-blue-800 px-6 py-2 text-white transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-900 md:block">
          مشاوره رایگان
        </button>
        <AlignLeft className="h-7 w-7 cursor-pointer md:hidden" />
      </div>
    </div>
  )
}
