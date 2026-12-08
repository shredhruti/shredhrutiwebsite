export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ServiceExecutionStep {
  step: string;
  detail: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  overview: string;
  challengesAddressed: string[];
  formats: string[];
  deliverables: string[];
  executionSteps: ServiceExecutionStep[];
  relevantIndustrySlugs: string[];
  whyItMatters: string;
  ourApproach: string;
  relatedCampaignSlugs: string[];
  relatedServiceSlugs: string[];
  ctaLabel: string;
}

export interface InsightSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export type InsightStatus = 'published' | 'draft';

export interface InsightArticle {
  slug: string;
  status: InsightStatus;
  publishedAt: string;
  updatedAt?: string;
  authorName: string;
  authorRole: string;
  authorUrl?: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  readTime: string;
  summary: string;
  sections: InsightSection[];
  relatedServiceSlugs: string[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  overview: string;
  possibilities: string[];
  planningNote: string;
  portfolioContext: string;
  hasDemonstratedWork: boolean;
  relatedCampaignSlugs: string[];
  ctaLabel: string;
}

export type CampaignCategory =
  | 'Family engagement'
  | 'Event staffing'
  | 'Retail promotions'
  | 'Promotional campaigns'
  | 'Community activations'
  | 'Outdoor promotions'
  | 'Product launches'
  | 'Brand activations'
  | 'Automotive promotions'
  | 'Corporate events';

export interface CampaignGalleryImage {
  src: string;
  alt: string;
  position?: string;
}

export interface CampaignItem {
  slug: string;
  brand: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  category: CampaignCategory;
  objective: string;
  contribution: string;
  executionNote: string;
  servicesDelivered: string[];
  relatedServiceSlug: string;
  relatedIndustrySlug: string;
  ctaLabel: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  gallery?: CampaignGalleryImage[];
  featuredOnHome?: boolean;
}

export interface ClientBrand {
  name: string;
  sector: string;
  campaignSlug: string;
  campaignSummary: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
  serviceTags?: string[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface ValuePillar {
  title: string;
  description: string;
}
