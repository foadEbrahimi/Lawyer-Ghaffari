import Image from 'next/image'
import React from 'react'

import person from '../../public/images/lawyer.jpg'

import { CalendarCheck, Play, Star } from 'lucide-react'

export default function Hero() {
  return (
    <div
      id="hero"
      className="flex min-h-[89.2dvh] flex-col gap-5 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10 lg:px-14 xl:px-16 2xl:px-36"
    >
      <div className="md:w-1/2">
        <div className="mb-8 flex w-fit items-center gap-1 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-medium text-white backdrop-blur-lg">
          <Star className="fill-bright-sun h-5 w-5" stroke="" />
          <span> بیش از ۱۵ سال تجربه موفق</span>
        </div>
        <h1 className="mt-4 text-5xl leading-[4rem] font-bold text-white lg:text-6xl">
          مشاوره حقوقی <br />
          <span className="bg-gradient-to-l from-blue-200 to-white bg-clip-text text-transparent">
            تخصصی و با تجربه
          </span>
        </h1>
        <p className="text-pattents-blue my-8 max-w-2xl text-xl leading-relaxed font-medium">
          دفاع از حقوق شما با بالاترین استانداردهای حرفه‌ای و تضمین دستیابی به
          عدالت. ما در کنار شما هستیم تا حقوق قانونی‌تان را به بهترین شکل تأمین
          کنیم.
        </p>
        <div className="flex items-center gap-3">
          <button className="text-blue-ribbon flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/80 bg-white px-6 py-4 text-lg font-bold transition-all duration-300 hover:-translate-y-1.5">
            <CalendarCheck className="h-5 w-5" />
            مشاوره رایگان
          </button>
          <button className="hover:bg-white-10 flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white px-6 py-4 text-lg font-bold text-white transition-all duration-300 hover:-translate-y-1.5">
            <Play fill="white" className="h-5 w-5" />
            خدمات ما
          </button>
        </div>
        <div className="mt-8 flex items-center gap-8">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white">500+</span>
            <span className="text-french-pass">پرونده موفق</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white">15+</span>
            <span className="text-french-pass">سال تجربه</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white">98٪</span>
            <span className="text-french-pass">رضایت موکلین</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center md:w-1/2">
        <div className="relative h-[500px] w-[400px] rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
          <Image
            src={person}
            alt="lawyer photo"
            className="h-full w-full rounded-2xl object-cover"
          />
          {/* <div className="h-full w-full rounded-2xl bg-red-200"></div> */}
          <div className="absolute -right-2 -bottom-4 flex w-[150px] items-center justify-center gap-4 rounded-2xl border border-white/20 bg-white/10 py-4 text-sm font-medium text-white backdrop-blur-xl md:-right-5">
            <span className="h-3 w-3 animate-pulse rounded-full bg-green-500"></span>
            آماده پاسخگویی
          </div>
        </div>
      </div>
    </div>
  )
}
