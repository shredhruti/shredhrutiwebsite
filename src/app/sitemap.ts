import type { MetadataRoute } from 'next';
import { ROUTES_SEO, SITE_CONFIG, getCanonicalUrl, type RouteSeoEntry } from '@/lib/seo';
import { servicesData } from '@/data/services';
import { serviceImageMap } from '@/data/serviceImages';
import { industriesData } from '@/data/industries';
import { campaignsData } from '@/data/campaigns';
import { publishedInsights } from '@/data/insights';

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
      ...(entry.image ? { images: [`${SITE_CONFIG.siteUrl}${entry.image}`] } : {}),
    }));

  const serviceEntries: MetadataRoute.Sitemap = servicesData.map((service) => {
    const img = serviceImageMap[service.slug];
    return {
      url: getCanonicalUrl(`/services/${service.slug}`),
      lastModified: DYNAMIC_CONTENT_DATES.services,
      ...(img ? { images: [`${SITE_CONFIG.siteUrl}${img.src}`] } : {}),
    };
  });

  const industryEntries: MetadataRoute.Sitemap = industriesData.map((industry) => ({
    url: getCanonicalUrl(`/industries/${industry.slug}`),
    lastModified: DYNAMIC_CONTENT_DATES.industries,
  }));

  const campaignEntries: MetadataRoute.Sitemap = campaignsData.map((campaign) => ({
    url: getCanonicalUrl(`/campaigns/${campaign.slug}`),
    lastModified: DYNAMIC_CONTENT_DATES.campaigns,
    ...(campaign.imageSrc ? { images: [`${SITE_CONFIG.siteUrl}${campaign.imageSrc}`] } : {}),
  }));

  const insightEntries: MetadataRoute.Sitemap = publishedInsights.map((article) => ({
    url: getCanonicalUrl(`/insights/${article.slug}`),
    lastModified: article.updatedAt ?? article.publishedAt ?? DYNAMIC_CONTENT_DATES.insights,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...industryEntries,
    ...campaignEntries,
    ...insightEntries,
  ];
}
