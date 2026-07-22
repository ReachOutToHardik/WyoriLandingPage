import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://wyori.app'

  const staticPages = [
    '',
    '/features',
    '/pricing',
    '/url-shortener',
    '/qr-code-generator',
    '/bio-pages',
    '/link-analytics',
    '/custom-domains',
    '/api-docs',
    '/docs',
    '/about',
    '/contact',
    '/blog',
    '/privacy',
    '/terms',
  ]

  const blogPosts = [
    'why-branded-links-get-more-clicks',
    'complete-guide-qr-codes-2025',
    'link-in-bio-strategy-instagram',
    'utm-parameters-explained',
    'url-shortener-comparison-2025',
    'short-links-email-marketing',
    'custom-domain-seo-benefits',
    'link-analytics-beginners-guide',
    'api-integration-guide',
  ]

  const staticEntries: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : path === '/blog' ? 'daily' : 'monthly',
    priority: path === '' ? 1.0 : path === '/pricing' || path === '/features' ? 0.9 : path.startsWith('/blog') ? 0.7 : 0.8,
  }))

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticEntries, ...blogEntries]
}
