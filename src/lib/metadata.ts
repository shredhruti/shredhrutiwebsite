import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { BreadcrumbItem, FaqItem } from '@/types';

interface CreateMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
}

const DEFAULT_OG_IMAGE = '/images/hero/brand-promotions.webp';

export function createPageMetadata({
  title,
  description,
  path = '/',
  keywords,
  image,
}: CreateMetadataOptions): Metadata {
  const canonicalUrl = `${siteConfig.siteUrl}${path}`;
  const ogImage = image || DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    keywords: keywords ?? [...siteConfig.defaultKeywords],
    alternates: { canonical: canonicalUrl },
    robots: siteConfig.isPreviewDeployment
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'en_IN',
      siteName: siteConfig.brandName,
      url: canonicalUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    name: siteConfig.brandName,
    description: siteConfig.defaultSeoDescription,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/brand/shre-dhruti-clean-vector.svg`,
    image: `${siteConfig.siteUrl}${DEFAULT_OG_IMAGE}`,
    founder: {
      '@type': 'Person',
      name: siteConfig.founderName,
      jobTitle: siteConfig.founderTitle,
    },
    email: siteConfig.email,
    telephone: siteConfig.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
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
      ...(item.href ? { item: `${siteConfig.siteUrl}${item.href}` } : {}),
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
      url: siteConfig.siteUrl,
    },
    url: `${siteConfig.siteUrl}${path}`,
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
