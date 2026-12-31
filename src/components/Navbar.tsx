'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Menu } from 'lucide-react'
import './quick-nav.css'
import Image from 'next/image'

function SectionLinks({ en }: { en: boolean }) {
  return (
    <>
      <a href="#biography">{en ? 'About' : 'درباره من'}</a>
      <a href="#services">{en ? 'Services' : 'خدمات'}</a>
      <a href="#success-cases">{en ? 'Cases' : 'پرونده‌ها'}</a>
      <a href="#testimonials">{en ? 'Reviews' : 'دیدگاه‌ها'}</a>
      <a href="#contact">{en ? 'Contact' : 'تماس'}</a>
    </>
  )
}

export default function Navbar({ en }: { en: boolean }) {
  const mast = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0)
    })
    if (mast.current) observer.observe(mast.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav
        ref={mast}
        className="mast"
        aria-label={en ? 'Main navigation' : 'ناوبری اصلی'}
      >
        <a href="#hero">
          <Image
            unoptimized
            src="/images/mg.svg"
            width={102}
            height={58}
            alt={en ? 'Marzieh Ghaffari' : 'مرضیه غفاری'}
          />
        </a>
        <div>
          <SectionLinks en={en} />
        </div>
        <span className="nav-actions">
          <a
            href={en ? '/' : '/en'}
            className="locale"
            dir="ltr"
            hrefLang={en ? 'fa' : 'en'}
            aria-label={en ? 'Switch to Persian' : 'تغییر زبان به انگلیسی'}
          >
            <span className={en ? '' : 'active'} lang="fa">
              فا
            </span>
            <span className={en ? 'active' : ''} lang="en">
              EN
            </span>
          </a>
          <a className="pill" href="#contact">
            {en ? 'Consultation' : 'درخواست مشاوره'}
          </a>
        </span>
      </nav>
      {visible && (
        <aside
          className="quick-nav"
          aria-label={en ? 'Quick navigation' : 'دسترسی سریع'}
        >
          <button
            type="button"
            popoverTarget="section-menu"
            aria-label={en ? 'Menu' : 'منو'}
          >
            <Menu size={23} aria-hidden />
          </button>
          <nav
            id="section-menu"
            popover="auto"
            aria-label={en ? 'Page sections' : 'بخش‌های صفحه'}
            onClick={(event) => {
              if ((event.target as Element).closest('a'))
                event.currentTarget.hidePopover()
            }}
          >
            <a href="#hero">
              {en ? 'Back to top' : 'بازگشت به بالا'} <ArrowUp size={16} />
            </a>
            <SectionLinks en={en} />
            <a href={en ? '/' : '/en'} lang={en ? 'fa' : 'en'}>
              {en ? 'فارسی' : 'English'}
            </a>
          </nav>
        </aside>
      )}
    </>
  )
}
