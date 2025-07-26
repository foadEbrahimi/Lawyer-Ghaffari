import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  images: {
    unoptimized: true,
    localPatterns: [
      {
        pathname: '/images/**',
        search: '',
      },
    ],
  },
}

export default nextConfig
