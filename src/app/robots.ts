import type { MetadataRoute } from 'next'

const SITE_URL = 'https://scholarcrafted.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api', '/dashboard', '/login', '/researcher', '/hero-concepts'],
      },
      {
        userAgent: ['Googlebot', 'OAI-SearchBot', 'GPTBot', 'PerplexityBot', 'ClaudeBot'],
        allow: '/',
        disallow: ['/admin', '/api', '/dashboard', '/login', '/researcher', '/hero-concepts'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
