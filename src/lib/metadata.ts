import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { BreadcrumbItem, FaqItem } from '@/types';
import {
  SITE_CONFIG,
  constructMetadata,
  getCanonicalUrl,
  type ConstructMetadataOptions,
} from './seo';

export { SITE_CONFIG, ROUTES_SEO, constructMetadata, getCanonicalUrl, getStaticRouteMetadata } from './seo';

export function createPageMetadata(options: ConstructMetadataOptions): Metadata {
  return constructMetadata(options);
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    name: siteConfig.brandName,
    description: siteConfig.defaultSeoDescription,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/brand/shre-dhruti-clean-vector.svg`,
    image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.defaultImage}`,
    founder: {
      '@type': 'Person',
      name: siteConfig.founderName,
      jobTitle: siteConfig.founderTitle,
    },
    email: siteConfig.email,
    telephone: siteConfig.phoneDisplay,
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phoneDisplay,
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi', 'Telugu'],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Brand Promotion, Manpower & Event Staffing Services',
      itemListElement: [
        'Brand Activations',
        'Promotional Campaigns',
        'Event Staffing',
        'Retail and In-store Promotions',
        'Product and Store Launches',
        'Community Activations',
        'BTL and Outdoor Promotions',
        'Exhibitions and Event Support',
        'On-ground Lead Generation',
      ].map((serviceName) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: serviceName,
        },
      })),
    },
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
      ...(item.href ? { item: getCanonicalUrl(item.href) } : {}),
    })),
  };
}

export function buildServiceJsonLd(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    provider: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    url: getCanonicalUrl(path),
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.brandName,
    url: SITE_CONFIG.siteUrl,
    inLanguage: 'en-IN',
    publisher: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: SITE_CONFIG.siteUrl,
    },
  };
}

export function buildFounderJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.founderName,
    jobTitle: siteConfig.founderTitle,
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    url: getCanonicalUrl('/founder'),
    image: `${SITE_CONFIG.siteUrl}/images/founder/rekha-pandre.webp`,
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Safely serializes JSON-LD payloads for inline script tags by escaping '<'
 * to prevent premature script-tag termination.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
