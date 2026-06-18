import localFont from 'next/font/local'

export const vazir = localFont({
  src: [
    {
      path: '../public/fonts/Vazirmatn-FD-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/Vazirmatn-FD-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/Vazirmatn-FD-Black.woff2',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-vazir',
  display: 'swap',
})
