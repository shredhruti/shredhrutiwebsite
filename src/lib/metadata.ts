import type { Metadata } from 'next';
import {
  constructMetadata,
  type ConstructMetadataOptions,
} from './seo';

export { SITE_CONFIG, ROUTES_SEO, constructMetadata, getCanonicalUrl, getStaticRouteMetadata } from './seo';
export {
  SCHEMA_IDS,
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildBreadcrumbSchema as buildBreadcrumbJsonLd,
  buildFaqSchema,
  buildFaqSchema as buildFaqJsonLd,
  buildFounderSchema,
  buildFounderSchema as buildFounderJsonLd,
  buildImageObjectSchema,
  buildOrganizationSchema,
  buildOrganizationSchema as buildOrganizationJsonLd,
  buildServiceSchema,
  buildWebPageSchema,
  buildWebSiteSchema,
  buildWebSiteSchema as buildWebSiteJsonLd,
  serializeJsonLd,
} from './schema';

export function createPageMetadata(options: ConstructMetadataOptions): Metadata {
  return constructMetadata(options);
}
