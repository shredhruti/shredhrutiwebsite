import type { MetadataRoute } from 'next';
import { getCanonicalUrl } from '@/lib/seo';
import { servicesData } from '@/data/services';
import { industriesData } from '@/data/industries';
import { campaignsData } from '@/data/campaigns';
import { insightsData } from '@/data/insights';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const primaryRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/service-areas', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/service-areas/hyderabad-telangana', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/request-a-quote', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/campaigns', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/industries', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/insights', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/clients', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/founder', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: '/join-our-team', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: '/faq', priority: 0.7, changeFrequency: 'monthly' as const },
  ];

  const serviceRoutes = servicesData.map((s) => ({
    path: `/services/${s.slug}`,
    priority: 0.9,
    changeFrequency: 'monthly' as const,
  }));
  const industryRoutes = industriesData.map((i) => ({
    path: `/industries/${i.slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }));
  const campaignRoutes = campaignsData.map((c) => ({
    path: `/campaigns/${c.slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }));
  const insightRoutes = insightsData.map((a) => ({
    path: `/insights/${a.slug}`,
    priority: 0.75,
    changeFrequency: 'monthly' as const,
  }));

  return [...primaryRoutes, ...serviceRoutes, ...industryRoutes, ...campaignRoutes, ...insightRoutes].map(
    ({ path, priority, changeFrequency }) => ({
      url: getCanonicalUrl(path || '/'),
      lastModified,
      changeFrequency,
      priority,
    })
  );
}
