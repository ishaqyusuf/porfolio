/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [{ source: '/cv/nexorlio', destination: '/cv/nexorlio.pdf' }]
  },
}

export default nextConfig
