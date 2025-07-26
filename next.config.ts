import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  // output: 'export',
  images: {
    remotePatterns: [new URL('https://marziehghafari.com/images/**')],
  },
}

export default nextConfig
