import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/events", destination: "/programming", permanent: true },
      { source: "/council", destination: "/governance", permanent: true },
      { source: "/about/news", destination: "/news", permanent: true },
      { source: "/about/executives", destination: "/about#leadership", permanent: true },
    ]
  },
}

export default nextConfig
