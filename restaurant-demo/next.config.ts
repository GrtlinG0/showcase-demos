import type { NextConfig } from 'next'

const isProd = process.env.NODE_ENV === 'production'

const nextConfig: NextConfig = {
  // In production, assets are served from the demo's own Vercel deployment
  // so the portfolio rewrite can proxy the HTML while assets load directly.
  assetPrefix: isProd ? 'https://ember-oak-demo-two.vercel.app' : '',
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'i.pravatar.cc' },
    ],
  },
}

export default nextConfig
