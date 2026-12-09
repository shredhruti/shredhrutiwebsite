import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

const OFFICIAL_PRODUCTION_DOMAIN = 'https://shredhruti.com';
const DEFAULT_SOCIAL_IMAGE = '/images/og/shre-dhruti-og.jpg';
const DEFAULT_SOCIAL_IMAGE_ALT =
  'Shre Dhruti Agency promotional staffing and brand activation team engaging audiences in India';

const DISALLOWED_HOST_PATTERNS = [
  /localhost/i,
  /127\.0\.0\.1/,
  /0\.0\.0\.0/,
  /\.in$/i,
  /\.vercel\.app$/i,
  /example\.com$/i,
];

/**
 * Resolves and validates NEXT_PUBLIC_SITE_URL safely, guaranteeing production
 * metadata never leaks localhost, preview domains, .in domains, or invalid URLs.
 */
export function resolveCanonicalSiteUrl(rawUrl?: string): string {
  if (!rawUrl || !rawUrl.trim()) {
    return OFFICIAL_PRODUCTION_DOMAIN;
  }

  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return OFFICIAL_PRODUCTION_DOMAIN;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (DISALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(hostname))) {
      return OFFICIAL_PRODUCTION_DOMAIN;
    }
    return `${parsed.protocol}//${parsed.host}`.replace(/\/+$/, '');
  } catch {
    return OFFICIAL_PRODUCTION_DOMAIN;
  }
}

export const SITE_CONFIG = {
  brandName: siteConfig.brandName,
  siteUrl: resolveCanonicalSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: 'en_IN',
  defaultImage: DEFAULT_SOCIAL_IMAGE,
  defaultImageAlt: DEFAULT_SOCIAL_IMAGE_ALT,
  isPreviewDeployment: siteConfig.isPreviewDeployment,
} as const;

/**
 * Normalizes route paths to one consistent canonical format (no trailing slash
 * except for root '/') matching Next.js `trailingSlash: false`.
 */
export function normalizeRoutePath(path = '/'): string {
  if (!path || path === '/') return '/';
  const cleaned = path.startsWith('/') ? path : `/${path}`;
  return cleaned.replace(/\/+$/, '') || '/';
}

export function getCanonicalUrl(path = '/'): string {
  const normalized = normalizeRoutePath(path);
  return normalized === '/' ? SITE_CONFIG.siteUrl : `${SITE_CONFIG.siteUrl}${normalized}`;
}

export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
  lastModified?: string;
}

export const ROUTES_SEO = {
  '/': {
    path: '/',
    title: 'Brand Activation & Event Staffing | Shre Dhruti Agency',
    description:
      'Promotional manpower, brand activations, event staffing, retail sampling, and BTL campaigns across Hyderabad and India.',
    image: '/images/og/shre-dhruti-og.jpg',
    imageAlt: 'Shre Dhruti Agency promotional staffing and brand activation showcase',
    lastModified: '2026-12-09',
  },
  '/about': {
    path: '/about',
    title: 'About Shre Dhruti Agency | Promotional Manpower India',
    description:
      'Discover how Shre Dhruti Agency delivers promotional manpower, brand activations, and coordinated event staffing across India.',
    image: '/images/services/event-staffing.webp',
    imageAlt: 'Shre Dhruti Agency uniformed promotional and event manpower team',
    lastModified: '2026-12-09',
  },
  '/founder': {
    path: '/founder',
    title: 'Rekha Pandre, Founder | Shre Dhruti Agency',
    description:
      'Meet Rekha Pandre, Founder & Brand Activation Consultant leading women-led promotional staffing and campaign coordination.',
    image: '/images/founder/rekha-pandre.webp',
    imageAlt: 'Rekha Pandre, Founder & Brand Activation Consultant at Shre Dhruti Agency',
    lastModified: '2026-12-09',
  },
  '/services': {
    path: '/services',
    title: 'Brand Activation & Staffing Services | Shre Dhruti Agency',
    description:
      'Explore nine promotional staffing, brand activation, retail sampling, BTL outdoor, and exhibition staffing services in India.',
    image: '/images/services/brand-activations.webp',
    imageAlt: 'Brand ambassador presenting products at an experiential activation booth',
    lastModified: '2026-12-09',
  },
  '/service-areas': {
    path: '/service-areas',
    title: 'Pan-India & Hyderabad Service Areas | Shre Dhruti Agency',
    description:
      'Coordinated promotional staffing, brand activations, and event manpower across Hyderabad, Telangana, and major Indian cities.',
    image: '/images/services/outdoor-promotions.webp',
    imageAlt: 'Outdoor promotional team coordinating a brand campaign',
    lastModified: '2026-12-09',
  },
  '/service-areas/hyderabad-telangana': {
    path: '/service-areas/hyderabad-telangana',
    title: 'Hyderabad & Telangana Brand Activations | Shre Dhruti Agency',
    description:
      'Promotional staffing, BTL lookwalkers, corporate event crew, and retail activations across Hyderabad and Telangana.',
    image: '/images/campaigns/other-approved-campaigns/novotel-event-staffing.jpg',
    imageAlt: 'Event staffing team deployed at Novotel in Kondapur, Hyderabad',
    lastModified: '2026-12-09',
  },
  '/industries': {
    path: '/industries',
    title: 'Industries We Serve | Shre Dhruti Agency',
    description:
      'Promotional staffing and activation formats tailored for FMCG, retail, automotive, healthcare, education, and corporate sectors.',
    lastModified: '2026-12-08',
  },
  '/campaigns': {
    path: '/campaigns',
    title: 'Campaign Portfolio & Case Studies | Shre Dhruti Agency',
    description:
      'Explore real promotional staffing, mall launch, retail sampling, exhibition, and outdoor BTL campaigns across India.',
    image: '/images/campaigns/ktm/ktm-mall-showcase.webp',
    imageAlt: 'KTM mall launch showcase staffed by Shre Dhruti Agency',
    lastModified: '2026-12-09',
  },
  '/insights': {
    path: '/insights',
    title: 'B2B Activation & Staffing Guides | Shre Dhruti Agency',
    description:
      'Practical checklists and planning guides for brand activations, retail sampling, exhibition staffing, and BTL campaigns.',
    lastModified: '2026-12-09',
  },
  '/clients': {
    path: '/clients',
    title: 'Esteemed Clients & Campaign Brands | Shre Dhruti Agency',
    description:
      'Explore the brands featured in Shre Dhruti Agency’s promotional campaign portfolio and documented case studies.',
    lastModified: '2026-12-08',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Shre Dhruti Agency | Book Promotional Staffing',
    description:
      'Connect with Rekha Pandre on WhatsApp or phone to discuss promotional manpower, brand activations, and event staffing.',
    lastModified: '2026-12-09',
  },
  '/request-a-quote': {
    path: '/request-a-quote',
    title: 'Request a Promotional Staffing Quote | Shre Dhruti Agency',
    description:
      'Share your campaign brief, dates, cities, and staffing headcount to request a quotation directly via WhatsApp.',
    lastModified: '2026-12-09',
  },
  '/join-our-team': {
    path: '/join-our-team',
    title: 'Join Our Promotional Team | Shre Dhruti Agency',
    description:
      'Apply for promotional staffing, brand promoter, event host, anchor, and activation support roles across India.',
    image: '/images/services/promotional-campaigns.webp',
    imageAlt: 'Promotional team engaging customers during an on-ground campaign',
    lastModified: '2026-12-09',
  },
  '/faq': {
    path: '/faq',
    title: 'Promotional Staffing FAQs | Shre Dhruti Agency',
    description:
      'Answers to common B2B questions about promotional staffing, brand activations, quotes, and working with Shre Dhruti Agency.',
    lastModified: '2026-12-09',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | Shre Dhruti Agency',
    description: 'Information about enquiry handling and privacy on the Shre Dhruti Agency website.',
    noIndex: true,
    lastModified: '2026-12-09',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | Shre Dhruti Agency',
    description: 'Website usage and enquiry terms for Shre Dhruti Agency.',
    noIndex: true,
    lastModified: '2026-12-08',
  },
  '/cookies': {
    path: '/cookies',
    title: 'Cookie Policy & Consent Settings | Shre Dhruti Agency',
    description:
      'Manage your real-time cookie preferences and learn how Shre Dhruti Agency uses essential and optional cookies.',
    noIndex: true,
    lastModified: '2026-12-08',
  },
} satisfies Record<string, RouteSeoEntry>;

function sanitizeTitle(rawTitle: string): string {
  const brandSuffix = `| ${SITE_CONFIG.brandName}`;
  const trimmed = rawTitle.trim();
  const duplicatePattern = new RegExp(`(\\|\\s*${SITE_CONFIG.brandName}\\s*){2,}$`, 'i');
  return trimmed.replace(duplicatePattern, brandSuffix);
}

function resolveSocialImageUrl(imagePath: string): string {
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  const normalizedPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  // On Vercel before custom domain shredhruti.com is attached, serve OG images
  // from the active .vercel.app host so WhatsApp/social crawlers can fetch them.
  const baseOrigin =
    vercelHost && vercelHost.endsWith('.vercel.app')
      ? `https://${vercelHost}`
      : SITE_CONFIG.siteUrl;
  return `${baseOrigin}${normalizedPath}`;
}

export function buildOpenGraphMetadata({
  title,
  description,
  canonicalUrl,
  image,
  imageAlt,
}: {
  title: string;
  description: string;
  canonicalUrl: string;
  image?: string;
  imageAlt?: string;
}): NonNullable<Metadata['openGraph']> {
  const resolvedImage = resolveSocialImageUrl(image || SITE_CONFIG.defaultImage);
  const resolvedAlt = imageAlt || `${title} — ${SITE_CONFIG.brandName}`;

  return {
    title,
    description,
    type: 'website',
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.brandName,
    url: canonicalUrl,
    images: [
      {
        url: resolvedImage,
        width: 1200,
        height: 630,
        alt: resolvedAlt,
      },
    ],
  };
}

export function buildTwitterMetadata({
  title,
  description,
  image,
  imageAlt,
}: {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}): NonNullable<Metadata['twitter']> {
  const resolvedImage = resolveSocialImageUrl(image || SITE_CONFIG.defaultImage);
  const resolvedAlt = imageAlt || `${title} — ${SITE_CONFIG.brandName}`;

  return {
    card: 'summary_large_image',
    title,
    description,
    images: [
      {
        url: resolvedImage,
        alt: resolvedAlt,
      },
    ],
  };
}

export function getRobotsConfig(noIndex = false): Metadata['robots'] {
  if (SITE_CONFIG.isPreviewDeployment || noIndex) {
    return { index: false, follow: noIndex };
  }
  return { index: true, follow: true };
}

export interface ConstructMetadataOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
}

export function constructMetadata({
  title,
  description,
  path = '/',
  image,
  imageAlt,
  noIndex = false,
}: ConstructMetadataOptions): Metadata {
  const cleanTitle = sanitizeTitle(title);
  const canonicalUrl = getCanonicalUrl(path);

  return {
    title: cleanTitle,
    description,
    alternates: { canonical: canonicalUrl },
    robots: getRobotsConfig(noIndex),
    openGraph: buildOpenGraphMetadata({
      title: cleanTitle,
      description,
      canonicalUrl,
      image,
      imageAlt,
    }),
    twitter: buildTwitterMetadata({
      title: cleanTitle,
      description,
      image,
      imageAlt,
    }),
  };
}

export function getStaticRouteMetadata(path: keyof typeof ROUTES_SEO): Metadata {
  const entry = ROUTES_SEO[path];
  return constructMetadata(entry);
}
