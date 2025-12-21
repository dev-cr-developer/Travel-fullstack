import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // distDir: 'build',
  productionBrowserSourceMaps: true,
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd2vwvwqb5i5vtf.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      // --- Naye Hostnames Yahan Hain ---
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'pixabay.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.pixabay.com', 
      },
    {
      protocol: 'https',
      hostname: 'images.freepik.com',  // Make sure Freepik is included
    },
    {
      protocol: 'https',
      hostname: 'cdn.freepik.com',  // Also include the CDN domain for Freepik
    },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
      {
        source: "/ingest/decide",
        destination: "https://us.i.posthog.com/decide",
      },
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap',
      },
    ];
  },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;