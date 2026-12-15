import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
    rules: {
      '*.mp4': {
        type: 'asset',
      },
    },
  },
  // Enable static export only when explicitly requested (e.g. OUTPUT_EXPORT=true).
  // In development and standard server mode, dynamic SSR allows live stores to load on demand.
  ...(process.env.OUTPUT_EXPORT === 'true' ? { output: 'export' } : {}),
  images: {
    unoptimized: true,
  },
  // Kitchen-leads version: the old home-page drafts are not part of this version.
  async redirects() {
    return [
      ...['/home', '/homeV2', '/homeV3'].map((source) => ({ source, destination: '/', permanent: false })),
      // 'For home chefs' page is not used in this version — cooks go straight to the application.
      { source: '/partners', destination: '/join?from=partners-redirect', permanent: false },
    ]
  },
}

export default nextConfig
