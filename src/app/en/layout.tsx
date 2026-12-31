import type { Metadata } from 'next'

import { gofteh } from '@/font'
import { cormorant, manrope } from '@/fonts/en'
import '../globals.css'

const title = 'Marzieh Ghaffari | Attorney at Law in Tehran'
const description =
  'Legal advice and representation in real estate, commercial, family and criminal matters in Tehran.'
export const metadata: Metadata = {
  metadataBase: new URL('https://www.marziehghafari.com'),
  title,
  description,
  alternates: { canonical: '/en', languages: { fa: '/', en: '/en' } },
  openGraph: {
    title,
    description,
    url: '/en',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/images/lawyer.webp', alt: 'Marzieh Ghaffari' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/lawyer.webp'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <meta name="theme-color" content="#0d1c32" />
      </head>
      <body
        className={`antialiased ${gofteh.variable} ${cormorant.variable} ${manrope.variable}`}
      >
        {children}
      </body>
    </html>
  )
}
