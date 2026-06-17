import Image from 'next/image'
import Link from 'next/link'

import NavbarMobile from './NavbarMobile'
import NavLinks from './NavLinks'

export default function Navbar() {
  return (
    <nav
      className="bg-surface border-outline-variant sticky top-0 z-50 border-b"
      aria-label="ناوبری اصلی"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
        <Link href="/" className="block h-12 w-auto">
          <Image
            unoptimized
            width={35}
            height={35}
            alt="لوگو مرضیه غفاری"
            src="/images/logo.png"
            className="h-full w-auto object-contain"
          />
        </Link>
        <NavLinks />
        <a
          href="#contact"
          className="bg-secondary text-on-secondary hover:bg-on-secondary-fixed hover:text-secondary-fixed rounded px-6 py-2 text-[13px] font-semibold tracking-wider uppercase transition-colors"
        >
          درخواست مشاوره
        </a>
        <NavbarMobile />
      </div>
    </nav>
  )
}
