import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  if (SITE_CONFIG.isPreviewDeployment) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/_next/static/', '/images/', '/brand/', '/clients/'],
        disallow: ['/api/'],
      },
      // Explicit AI search retrieval & citation crawlers (distinct from model-training bots)
      {
        userAgent: [
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Claude-SearchBot',
          'Claude-User',
        ],
        allow: ['/'],
        disallow: ['/api/'],
      },
    ],
    sitemap: `${SITE_CONFIG.siteUrl}/sitemap.xml`,
  };
}
