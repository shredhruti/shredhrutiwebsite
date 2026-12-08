import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { servicesData } from '@/data/services';
import { industriesData } from '@/data/industries';
import { campaignsData } from '@/data/campaigns';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl || 'https://example.com';

  const staticRoutes = [
    '',
    '/about',
    '/founder',
    '/services',
    '/industries',
    '/campaigns',
    '/clients',
    '/join-our-team',
    '/contact',
    '/request-a-quote',
    '/faq',
    '/privacy-policy',
    '/cookies',
    '/terms-and-conditions',
  ];

  const serviceRoutes = servicesData.map((s) => `/services/${s.slug}`);
  const industryRoutes = industriesData.map((i) => `/industries/${i.slug}`);
  const campaignRoutes = campaignsData.map((c) => `/campaigns/${c.slug}`);

  const allRoutes = [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...campaignRoutes,
  ];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
