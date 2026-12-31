import localFont from 'next/font/local'

export const cormorant = localFont({
  src: [
    {
      path: './cormorant-garamond-latin-600-normal.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: './cormorant-garamond-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: './cormorant-garamond-latin-500-italic.woff2',
      weight: '500',
      style: 'italic',
    },
  ],
  variable: '--font-cormorant',
  display: 'swap',
})

export const manrope = localFont({
  src: [
    { path: './manrope-latin-400-normal.woff2', weight: '400' },
    { path: './manrope-latin-500-normal.woff2', weight: '500' },
  ],
  variable: '--font-manrope',
  display: 'swap',
})
