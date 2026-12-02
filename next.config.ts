import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
 output: "standalone",
  images: {
    localPatterns: [
      {
        pathname: '/images/**',
        search: '',
      },
    ],
  },
}

export default nextConfig
