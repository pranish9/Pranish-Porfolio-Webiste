import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Every page is static, so the site ships as plain files (out/) served by Cloudflare's asset hosting
  output: 'export',
  // No image server on a static host; the images in public/ are pre-sized WebP instead
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true }
}

export default nextConfig
