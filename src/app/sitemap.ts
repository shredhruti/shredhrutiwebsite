import type { MetadataRoute } from 'next';
import { ROUTES_SEO, SITE_CONFIG, getCanonicalUrl, type RouteSeoEntry } from '@/lib/seo';
import { servicesData } from '@/data/services';
import { industriesData } from '@/data/industries';
import { campaignsData } from '@/data/campaigns';
import { insightsData } from '@/data/insights';

const DYNAMIC_CONTENT_DATES = {
  services: '2026-12-09',
  industries: '2026-12-08',
  campaigns: '2026-12-09',
  insights: '2026-12-09',
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  if (SITE_CONFIG.isPreviewDeployment) {
    return [];
  }

  // Static routes derived directly from ROUTES_SEO excluding any noIndex utility pages
  const staticEntries: MetadataRoute.Sitemap = Object.values(ROUTES_SEO)
    .filter((entry: RouteSeoEntry) => !entry.noIndex)
    .map((entry: RouteSeoEntry) => ({
      url: getCanonicalUrl(entry.path),
      ...(entry.lastModified ? { lastModified: entry.lastModified } : {}),
    }));

  const serviceEntries: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: getCanonicalUrl(`/services/${service.slug}`),
    lastModified: DYNAMIC_CONTENT_DATES.services,
  }));

  const industryEntries: MetadataRoute.Sitemap = industriesData.map((industry) => ({
    url: getCanonicalUrl(`/industries/${industry.slug}`),
    lastModified: DYNAMIC_CONTENT_DATES.industries,
  }));

  const campaignEntries: MetadataRoute.Sitemap = campaignsData.map((campaign) => ({
    url: getCanonicalUrl(`/campaigns/${campaign.slug}`),
    lastModified: DYNAMIC_CONTENT_DATES.campaigns,
  }));

  const insightEntries: MetadataRoute.Sitemap = insightsData.map((article) => ({
    url: getCanonicalUrl(`/insights/${article.slug}`),
    lastModified: DYNAMIC_CONTENT_DATES.insights,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...industryEntries,
    ...campaignEntries,
    ...insightEntries,
  ];
}
