import type { Metadata } from 'next'

import { vazir } from '@/font'
import './globals.css'

export const metadata: Metadata = {
  title: 'مرضیه غفاری | وکیل پایه یک دادگستری',
  description: 'وکالت و مشاوره حقوقی در دعاوی حقوقی و کیفری',
  keywords: ['وکیل', 'وکالت', 'مشاوره حقوقی', 'مرضیه غفاری'],
  authors: [{ name: 'مرضیه غفاری' }],
  creator: 'مرضیه غفاری',
  openGraph: {
    title: 'مرضیه غفاری | وکیل و مشاور حقوقی',
    description: 'وکالت و مشاوره حقوقی تخصصی',
    url: 'https://marziehghafari.com',
    siteName: 'مرضیه غفاری',
    locale: 'fa_IR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
