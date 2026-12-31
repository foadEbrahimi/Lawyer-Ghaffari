import localFont from 'next/font/local'

export const peyda = localFont({
  src: [
    { path: './fonts/Peyda-Regular.woff2', weight: '400' },
    { path: './fonts/Peyda-Medium.woff2', weight: '500' },
    { path: './fonts/Peyda-Bold.woff2', weight: '700' },
  ],
  variable: '--font-peyda',
  display: 'swap',
})

export const gofteh = localFont({
  src: './fonts/GoftehFaNum.woff2',
  weight: '900',
  variable: '--font-gofteh',
  display: 'swap',
})
