import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // Fallback runs AFTER Next.js routing — only catches paths with no matching page
      // So /about, /pricing, /blog etc. are served normally by this app
      // Unknown slugs like /abc123 get proxied to go.wyori.app which handles the redirect
      fallback: [
        {
          source: "/:slug",
          destination: "https://dashboard.wyori.app/:slug",
        },
      ],
    };
  },
};

export default nextConfig;
