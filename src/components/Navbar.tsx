import Image from 'next/image'
import Link from 'next/link'

import { AlignLeft } from 'lucide-react'

export default function Navbar() {
  return (
    <nav
      className="bg-white-95 shadow-navbarShadow2 flex items-center justify-between px-5 py-3.5 md:px-10 lg:px-14 xl:px-16 2xl:px-36"
      aria-label="ناوبری اصلی"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 p-2.5">
          <Image
            unoptimized
            width={48}
            height={48}
            alt="لوگو مرضیه غفاری"
            src={'/images/logo.png'}
          />
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-[#173cde]">دفتر وکالت</span>
          <span className="text-blue-ribbon text-sm font-medium">
            مرضیه غفاری
          </span>
        </div>
      </div>
      <div className="hidden md:block">
        <ul className="text-oxford-blue flex items-center gap-10 font-medium [&>*]:cursor-pointer">
          <li>
            <Link href="/" className="navbar-item">
              خانه
            </Link>
          </li>
          <li>
            <a href="#biography" className="navbar-item">
              بیوگرافی
            </a>
          </li>
          <li>
            <a href="#services" className="navbar-item">
              خدمات حقوقی
            </a>
          </li>
          <li>
            <a href="#success-cases" className="navbar-item">
              پرونده های موفق
            </a>
          </li>
          <li>
            <a href="#contact" className="navbar-item">
              راه های ارتباط
            </a>
          </li>
        </ul>
      </div>
      <button className="hidden cursor-pointer rounded-full bg-gradient-to-r from-blue-500 to-blue-800 px-6 py-2 text-white transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-900 md:block">
        مشاوره رایگان
      </button>
      <AlignLeft className="h-7 w-7 cursor-pointer md:hidden" />
    </nav>
  )
}
