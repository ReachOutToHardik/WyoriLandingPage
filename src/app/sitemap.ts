import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://wyori.app'
  const now = new Date()

  // Core pages — highest priority
  const corePages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/features`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/pricing`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/url-shortener`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
  ]

  // Tool pages — high priority for programmatic SEO acquisition funnel
  const toolPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/tools`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/tools/image-compressor`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/tools/compress-image-to-10kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-15kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-20kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-25kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-30kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-40kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-50kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-100kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-200kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-300kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-500kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-1mb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-2mb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-3mb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-5mb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-for-discord`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-for-whatsapp`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-jpg`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-png`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-webp`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-for-passport`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-signature`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-photo-for-ssc`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-photo-for-upsc`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-photo-for-neet`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-for-email`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-for-instagram`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/merge-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/split-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/image-to-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/pdf-to-image`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/protect-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/unlock-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/add-watermark`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/rotate-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/delete-pdf-pages`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/add-page-numbers`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/voice-recorder`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/audio-trimmer`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/audio-extractor`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/volume-booster`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/audio-speed-changer`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
  ]

  // Feature pages — high priority
  const featurePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/link-analytics`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/custom-domains`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/qr-code-generator`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/bio-pages`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/api-docs`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/docs`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
  ]

  // Content pages
  const contentPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ]

  // Legal pages
  const legalPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ]

  // Blog posts
  const blogSlugs = [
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

  const blogEntries: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...corePages, ...toolPages, ...featurePages, ...contentPages, ...legalPages, ...blogEntries]
}
