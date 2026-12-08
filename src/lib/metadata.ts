import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { BreadcrumbItem } from '@/types';

interface CreateMetadataOptions {
  title: string;
  description: string;
  path?: string;
}

export function createPageMetadata({
  title,
  description,
  path = '/',
}: CreateMetadataOptions): Metadata {
  const canonicalUrl = siteConfig.siteUrl ? `${siteConfig.siteUrl}${path}` : undefined;

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    robots: siteConfig.isPreviewDeployment
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: siteConfig.brandName,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brandName,
    description: siteConfig.defaultSeoDescription,
    founder: {
      '@type': 'Person',
      name: siteConfig.founderName,
      jobTitle: siteConfig.founderTitle,
    },
    email: siteConfig.email,
    telephone: siteConfig.phoneDisplay,
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href && siteConfig.siteUrl ? { item: `${siteConfig.siteUrl}${item.href}` } : {}),
    })),
  };
}

export function buildServiceJsonLd(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: {
      '@type': 'Organization',
      name: siteConfig.brandName,
    },
    ...(siteConfig.siteUrl ? { url: `${siteConfig.siteUrl}${path}` } : {}),
  };
}

/**
 * Safely serializes JSON-LD payloads for inline script tags by escaping '<'
 * to prevent premature script-tag termination.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
