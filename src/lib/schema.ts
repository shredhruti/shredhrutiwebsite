import { siteConfig } from '@/config/site';
import { SITE_CONFIG, getCanonicalUrl } from '@/lib/seo';
import type { BreadcrumbItem, FaqItem } from '@/types';

export const SCHEMA_IDS = {
  organization: `${SITE_CONFIG.siteUrl}/#organization`,
  website: `${SITE_CONFIG.siteUrl}/#website`,
  founder: `${SITE_CONFIG.siteUrl}/founder#person`,
} as const;

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': SCHEMA_IDS.organization,
    name: siteConfig.brandName,
    description: siteConfig.defaultSeoDescription,
    url: SITE_CONFIG.siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.siteUrl}/brand/shre-dhruti-clean-vector.svg`,
    },
    image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.defaultImage}`,
    founder: {
      '@type': 'Person',
      '@id': SCHEMA_IDS.founder,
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
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SCHEMA_IDS.website,
    name: siteConfig.brandName,
    url: SITE_CONFIG.siteUrl,
    inLanguage: 'en-IN',
    publisher: {
      '@id': SCHEMA_IDS.organization,
    },
  };
}

export function buildWebPageSchema({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  const url = getCanonicalUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-IN',
    isPartOf: {
      '@id': SCHEMA_IDS.website,
    },
    about: {
      '@id': SCHEMA_IDS.organization,
    },
  };
}

export function buildFounderSchema() {
  const url = getCanonicalUrl('/founder');
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': SCHEMA_IDS.founder,
    name: siteConfig.founderName,
    jobTitle: siteConfig.founderTitle,
    worksFor: {
      '@id': SCHEMA_IDS.organization,
    },
    url,
    image: `${SITE_CONFIG.siteUrl}/images/founder/rekha-pandre.webp`,
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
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

export function buildServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const url = getCanonicalUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType: name,
    description,
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    provider: {
      '@id': SCHEMA_IDS.organization,
    },
    url,
  };
}

export function buildArticleSchema({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  authorName,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
}) {
  const url = getCanonicalUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline,
    description,
    inLanguage: 'en-IN',
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    author:
      authorName === 'Rekha Pandre'
        ? { '@id': SCHEMA_IDS.founder }
        : { '@id': SCHEMA_IDS.organization },
    publisher: {
      '@id': SCHEMA_IDS.organization,
    },
    mainEntityOfPage: url,
  };
}

export function buildImageObjectSchema({
  src,
  alt,
  pagePath,
}: {
  src: string;
  alt: string;
  pagePath: string;
}) {
  const contentUrl = src.startsWith('http') ? src : `${SITE_CONFIG.siteUrl}${src}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl,
    caption: alt,
    representativeOfPage: true,
    isPartOf: {
      '@id': `${getCanonicalUrl(pagePath)}#webpage`,
    },
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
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
