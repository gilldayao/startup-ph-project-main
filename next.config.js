/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*',
        port: '',
      },
      {
        protocol: 'http',
        hostname: '*',
        port: '',
      },
      {
        hostname: 'localhost',
        port: '8000',
      },
    ],
  },
  devIndicators: {
    buildActivity: false,
  },
}

module.exports = nextConfig
