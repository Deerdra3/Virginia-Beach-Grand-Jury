/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Force cache busting with new timestamp for PDF update
  generateBuildId: async () => {
    return `build-pdf-final-${Date.now()}`
  },
  // Disable caching completely
  onDemandEntries: {
    maxInactiveAge: 1000,
    pagesBufferLength: 1,
  },
  // Strong cache prevention headers with new timestamp
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate, max-age=0',
          },
          {
            key: 'Pragma',
            value: 'no-cache',
          },
          {
            key: 'Expires',
            value: '0',
          },
          {
            key: 'X-Cache-Buster',
            value: `pdf-final-${Date.now()}`,
          },
        ],
      },
    ]
  },
}

export default nextConfig
