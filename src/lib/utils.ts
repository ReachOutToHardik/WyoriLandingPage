import { ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const RESERVED_SLUGS = new Set([
  "login", "signup", "dashboard", "admin", "adminhardik", "api",
  "auth", "bio", "onboarding", "settings", "app", "www",
  "help", "support", "about", "pricing", "terms", "privacy",
  "blog", "docs", "status", "careers", "contact", "tools",
  "features", "link-analytics", "custom-domains", "qr-code-generator",
  "url-shortener", "bio-pages", "api-docs", "coming-soon", "403", "501"
])

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug.toLowerCase().trim())
}
