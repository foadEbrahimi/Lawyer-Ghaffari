'use client'
import React from 'react'

import CountUp from 'react-countup'

export default function HeroCounter() {
  return (
    <dl className="mt-8 flex items-center gap-8">
      <div dir="ltr" className="flex flex-col items-center">
        <CountUp
          start={0}
          prefix="+"
          delay={0}
          end={500}
          duration={3}
          separator=" "
        >
          {({ countUpRef }: { countUpRef: React.RefObject<HTMLElement> }) => (
            <dt className="text-3xl font-bold text-white" ref={countUpRef}></dt>
          )}
        </CountUp>
        <dd className="text-french-pass">پرونده موفق</dd>
      </div>
      <div dir="ltr" className="flex flex-col items-center">
        <CountUp
          start={0}
          prefix="+"
          delay={0}
          end={18}
          duration={3}
          separator=" "
        >
          {({ countUpRef }: { countUpRef: React.RefObject<HTMLElement> }) => (
            <dt className="text-3xl font-bold text-white" ref={countUpRef}></dt>
          )}
        </CountUp>
        <dd className="text-french-pass">سال تجربه</dd>
      </div>
      <div className="flex flex-col items-center">
        <CountUp
          start={0}
          prefix="٪"
          delay={0}
          end={97}
          duration={3}
          separator=" "
        >
          {({ countUpRef }: { countUpRef: React.RefObject<HTMLElement> }) => (
            <dt className="text-3xl font-bold text-white" ref={countUpRef}></dt>
          )}
        </CountUp>
        <dd className="text-french-pass">رضایت موکلین</dd>
      </div>
    </dl>
  )
}
