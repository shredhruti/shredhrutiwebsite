import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  if (siteConfig.isPreviewDeployment) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    ...(siteConfig.siteUrl ? { sitemap: `${siteConfig.siteUrl}/sitemap.xml` } : {}),
  };
}
