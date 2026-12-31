import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: { root: __dirname },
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
