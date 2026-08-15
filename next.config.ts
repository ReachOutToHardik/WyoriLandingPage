import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // Fallback runs AFTER Next.js routing — only catches paths with no matching page
      // So /about, /pricing, /blog etc. are served normally by this app
      // Unknown slugs like /abc123 or /abc123/click get proxied to dashboard.wyori.app
      fallback: [
        {
          source: "/:slug/:path*",
          destination: "https://dashboard.wyori.app/:slug/:path*",
        },
        {
          source: "/:slug",
          destination: "https://dashboard.wyori.app/:slug",
        },
      ],
    };
  },
};

export default nextConfig;
