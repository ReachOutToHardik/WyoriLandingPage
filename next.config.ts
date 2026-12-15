import type { NextConfig } from "next";

// Old URLs Google still knows (they were in an earlier sitemap) → closest live page.
// Permanent redirects pass their accumulated value on instead of wasting it on a 404.
const OLD_URLS: Record<string, string> = {
  "/blog/best-free-online-audio-speed-changer-tools": "/blog/how-to-speed-up-audio-without-changing-pitch",
  "/blog/how-to-compress-image-to-10kb-online": "/tools/compress-image-to-10kb",
  "/blog/why-branded-short-domains-matter-for-business": "/url-shortener",
  "/blog/how-to-use-qr-codes-in-print-marketing": "/tools",
  "/blog/utm-parameters-complete-guide-for-marketers": "/url-shortener",
  "/blog/utm-parameters-explained": "/url-shortener",
  "/blog/link-tracking-vs-google-analytics": "/url-shortener",
  "/blog/how-to-protect-links-with-passwords-and-expiry": "/url-shortener",
  "/blog/free-url-shortener-no-sign-up-guide": "/url-shortener",
  "/blog/free-url-shortener-with-click-analytics": "/url-shortener",
  "/blog/top-link-management-strategies-for-agencies": "/url-shortener",
  "/blog/how-to-fix-broken-links-without-losing-traffic": "/url-shortener",
  "/blog/deep-linking-guide-for-mobile-apps": "/url-shortener",
  "/blog/url-shortener-comparison-2025": "/url-shortener",
  "/blog/short-links-email-marketing": "/url-shortener",
  "/blog/custom-domain-seo-benefits": "/url-shortener",
  "/blog/link-analytics-beginners-guide": "/url-shortener",
  "/blog/api-integration-guide": "/url-shortener",
  "/faq": "/",
  "/security": "/privacy",
  "/report-abuse": "/contact",
};

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Vercel's default address serves the same site: send it to the real domain so
      // Google and AI crawlers only ever see one copy. Preview URLs use other hosts.
      {
        source: "/:path*",
        has: [{ type: "host", value: "wyorilandingpage.vercel.app" }],
        destination: "https://www.wyori.app/:path*",
        permanent: true,
      },
      ...Object.entries(OLD_URLS).map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
