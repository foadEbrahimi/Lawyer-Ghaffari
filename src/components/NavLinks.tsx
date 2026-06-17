'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const links = [
  { id: 'hero', label: 'خانه', href: '/' },
  { id: 'services', label: 'خدمات حقوقی', href: '#services' },
  { id: 'biography', label: 'درباره ما', href: '#biography' },
  { id: 'success-cases', label: 'پرونده‌های موفق', href: '#success-cases' },
  { id: 'contact', label: 'تماس', href: '#contact' },
]

export default function NavLinks() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    links.forEach((link) => {
      const el = document.getElementById(link.id)
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(link.id)
            }
          })
        },
        { rootMargin: '-40% 0px -55% 0px' }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((o) => o.disconnect())
    }
  }, [])

  return (
    <div className="hidden items-center gap-8 md:flex">
      {links.map((link) =>
        link.href === '/' ? (
          <Link
            key={link.id}
            href="/"
            className={`text-sm font-semibold leading-[28px] transition-all duration-300 lg:text-[17px] ${
              active === link.id
                ? 'border-b-2 border-secondary pb-1 text-primary'
                : 'text-on-surface-variant hover:text-secondary'
            }`}
          >
            {link.label}
          </Link>
        ) : (
          <a
            key={link.id}
            href={link.href}
            className={`text-sm font-semibold leading-[28px] transition-all duration-300 lg:text-[17px] ${
              active === link.id
                ? 'border-b-2 border-secondary pb-1 text-primary'
                : 'text-on-surface-variant hover:text-secondary'
            }`}
          >
            {link.label}
          </a>
        )
      )}
    </div>
  )
}
