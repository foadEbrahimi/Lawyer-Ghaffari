import type { Metadata } from 'next'

import { gofteh, peyda } from '@/font'
import '../globals.css'

export const metadata: Metadata = {
  title: 'مرضیه غفاری | وکیل پایه یک دادگستری و مشاور حقوقی',
  description:
    'وکالت و مشاوره حقوقی تخصصی در دعاوی حقوقی و کیفری، ملکی، خانواده و تجاری. بیش از ۱۰ سال سابقه موفق در محاکم دادگستری.',
  keywords: [
    'وکیل',
    'وکالت',
    'مشاوره حقوقی',
    'مرضیه غفاری',
    'وکیل پایه یک دادگستری',
    'دعاوی ملکی',
    'دعاوی خانواده',
    'دعاوی کیفری',
    'دعاوی تجاری',
    'وکیل تهران',
  ],
  authors: [{ name: 'مرضیه غفاری' }],
  creator: 'مرضیه غفاری',
  publisher: 'مرضیه غفاری',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://marziehghafari.com'),
  alternates: {
    canonical: '/',
    languages: { fa: '/', en: '/en' },
  },
  openGraph: {
    title: 'مرضیه غفاری | وکیل پایه یک دادگستری و مشاور حقوقی',
    description:
      'وکالت و مشاوره حقوقی تخصصی در دعاوی حقوقی و کیفری، ملکی، خانواده و تجاری.',
    url: 'https://marziehghafari.com',
    siteName: 'دفتر وکالت مرضیه غفاری',
    locale: 'fa_IR',
    type: 'website',
    images: [
      {
        url: '/images/og-fa.webp',
        width: 1536,
        height: 806,
        type: 'image/webp',
        alt: 'مرضیه غفاری - وکیل پایه یک دادگستری',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مرضیه غفاری | وکیل پایه یک دادگستری و مشاور حقوقی',
    description:
      'وکالت و مشاوره حقوقی تخصصی در دعاوی حقوقی و کیفری، ملکی، خانواده و تجاری.',
    images: ['/images/og-fa.webp'],
    creator: '@marziehghafari',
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
  icons: {
    icon: '/images/mg.svg',
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <meta name="theme-color" content="#0d1c32" />
      </head>
      <body className={`antialiased ${gofteh.variable} ${peyda.variable}`}>{children}</body>
    </html>
  )
}
