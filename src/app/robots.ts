import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard', '/login', '/signup', '/coming-soon', '/adminlanding'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/dashboard', '/login', '/signup', '/coming-soon', '/adminlanding'],
      },
    ],
    sitemap: 'https://www.wyori.app/sitemap.xml',
    host: 'https://www.wyori.app',
  }
}
