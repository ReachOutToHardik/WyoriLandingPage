import type { MetadataRoute } from 'next'
import { HOME_LOAN_AMOUNTS } from '@/lib/homeLoanAmounts'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.wyori.app'
  const now = new Date()

  // Core pages — highest priority
  const corePages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/features`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/pricing`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/url-shortener`, lastModified: now, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/qr-code-generator`, lastModified: now, changeFrequency: 'monthly', priority: 0.92 },
    { url: `${baseUrl}/link-analytics`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/custom-domains`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/bio-pages`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/api-docs`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/docs`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
  ]

  // Calculator & Converter tools (22 tools) — high intent SEO acquisition
  const calculatorPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/tools/percentage-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/marks-percentage-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/cgpa-to-percentage-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/age-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/bmi-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/emi-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/home-loan-emi-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/car-loan-emi-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/personal-loan-emi-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/sip-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/fd-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/rd-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/ppf-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/simple-interest-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.91 },
    { url: `${baseUrl}/tools/compound-interest-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.91 },
    { url: `${baseUrl}/tools/gst-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/salary-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/gratuity-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/tip-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.90 },
    { url: `${baseUrl}/tools/discount-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.90 },
    { url: `${baseUrl}/tools/currency-converter`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/temperature-converter`, lastModified: now, changeFrequency: 'weekly', priority: 0.90 },
  ]

  // Image tools suite — programmatic SEO acquisition funnel
  const imagePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/tools`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/tools/image-compressor`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/tools/compress-image-to-10kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.94 },
    { url: `${baseUrl}/tools/compress-image-to-15kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-20kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-25kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/compress-image-to-30kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-40kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/compress-image-to-50kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-100kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-200kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/compress-image-to-300kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/compress-image-to-500kb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-1mb`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-to-2mb`, lastModified: now, changeFrequency: 'weekly', priority: 0.91 },
    { url: `${baseUrl}/tools/compress-image-to-3mb`, lastModified: now, changeFrequency: 'weekly', priority: 0.91 },
    { url: `${baseUrl}/tools/compress-image-to-5mb`, lastModified: now, changeFrequency: 'weekly', priority: 0.91 },
    { url: `${baseUrl}/tools/compress-image-for-discord`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/compress-image-for-whatsapp`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-jpg`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-png`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-webp`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-for-passport`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-signature`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-photo-for-ssc`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-photo-for-upsc`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-photo-for-neet`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/tools/compress-image-for-email`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/compress-image-for-instagram`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
  ]

  // PDF & Audio suites — boosted audio priorities based on GSC impression data
  const documentAndAudioPages: MetadataRoute.Sitemap = [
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
    // Audio tools — elevated priority based on 901+ GSC impressions
    { url: `${baseUrl}/tools/audio-extractor`, lastModified: now, changeFrequency: 'weekly', priority: 0.96 },
    { url: `${baseUrl}/tools/volume-booster`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/tools/audio-speed-changer`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/tools/audio-trimmer`, lastModified: now, changeFrequency: 'weekly', priority: 0.94 },
    { url: `${baseUrl}/tools/voice-recorder`, lastModified: now, changeFrequency: 'weekly', priority: 0.90 },
  ]

  // Blog posts & guides — adding all confirmed + SEO-targeted posts
  const blogPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.82 },
    { url: `${baseUrl}/blog/why-branded-links-get-more-clicks`, lastModified: now, changeFrequency: 'monthly', priority: 0.78 },
    { url: `${baseUrl}/blog/why-branded-short-domains-matter-for-business`, lastModified: now, changeFrequency: 'monthly', priority: 0.77 },
    { url: `${baseUrl}/blog/how-to-use-qr-codes-in-print-marketing`, lastModified: now, changeFrequency: 'monthly', priority: 0.77 },
    { url: `${baseUrl}/blog/utm-parameters-complete-guide-for-marketers`, lastModified: now, changeFrequency: 'monthly', priority: 0.77 },
    { url: `${baseUrl}/blog/link-tracking-vs-google-analytics`, lastModified: now, changeFrequency: 'monthly', priority: 0.76 },
    { url: `${baseUrl}/blog/how-to-protect-links-with-passwords-and-expiry`, lastModified: now, changeFrequency: 'monthly', priority: 0.76 },
    { url: `${baseUrl}/blog/free-url-shortener-no-sign-up-guide`, lastModified: now, changeFrequency: 'monthly', priority: 0.78 },
    { url: `${baseUrl}/blog/top-link-management-strategies-for-agencies`, lastModified: now, changeFrequency: 'monthly', priority: 0.76 },
    { url: `${baseUrl}/blog/how-to-fix-broken-links-without-losing-traffic`, lastModified: now, changeFrequency: 'monthly', priority: 0.76 },
    { url: `${baseUrl}/blog/deep-linking-guide-for-mobile-apps`, lastModified: now, changeFrequency: 'monthly', priority: 0.76 },
    // New audio-tool-targeted blog posts for long-tail coverage
    { url: `${baseUrl}/blog/how-to-extract-audio-from-video-online-free`, lastModified: now, changeFrequency: 'monthly', priority: 0.78 },
    { url: `${baseUrl}/blog/how-to-boost-audio-volume-online`, lastModified: now, changeFrequency: 'monthly', priority: 0.77 },
    { url: `${baseUrl}/blog/best-free-online-audio-speed-changer-tools`, lastModified: now, changeFrequency: 'monthly', priority: 0.77 },
    { url: `${baseUrl}/blog/how-to-compress-image-to-10kb-online`, lastModified: now, changeFrequency: 'monthly', priority: 0.78 },
    { url: `${baseUrl}/blog/free-url-shortener-with-click-analytics`, lastModified: now, changeFrequency: 'monthly', priority: 0.78 },
  ]

  // Legal & informational pages
  const infoPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/security`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/report-abuse`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ]

  // Programmatic home loan amount pages ("32 lakh home loan emi" etc.)
  const homeLoanAmountPages: MetadataRoute.Sitemap = HOME_LOAN_AMOUNTS.map((a) => ({
    url: `${baseUrl}/tools/home-loan-emi-calculator/${a.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [
    ...corePages,
    ...calculatorPages,
    ...homeLoanAmountPages,
    ...imagePages,
    ...documentAndAudioPages,
    ...blogPages,
    ...infoPages,
  ]
}

