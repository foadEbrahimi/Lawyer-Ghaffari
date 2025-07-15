import type { Metadata } from 'next'

import { vazir } from '@/font'
import './globals.css'

export const metadata: Metadata = {
  title: 'وبسایت وکیل | خدمات حقوقی',
  description: 'معرفی خدمات وکیل، سوابق و راه‌های ارتباط با ما',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`antialiased ${vazir.className}`}>{children}</body>
    </html>
  )
}
