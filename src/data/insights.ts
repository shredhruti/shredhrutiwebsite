import type { InsightArticle } from '@/types';

export const insightsData: InsightArticle[] = [
  {
    slug: 'how-to-plan-brand-activation-in-india',
    status: 'published',
    publishedAt: '2026-12-09',
    authorName: 'Rekha Pandre',
    authorRole: 'Founder & Brand Activation Consultant',
    authorUrl: '/founder',
    title: 'How to Plan an On-Ground Brand Activation & Staffing Brief in India',
    seoTitle: 'How to Plan a Brand Activation & Staffing Brief | Shre Dhruti Agency',
    seoDescription:
      'A practical B2B checklist for scoping brand activations, briefing promotional manpower, and coordinating venue execution across Indian markets.',
    category: 'Campaign Planning',
    readTime: '4 min read',
    summary:
      'Successful on-ground activations start long before event day. Use this structured briefing framework to align venue context, promoter profiles, and supervisor accountability.',
    relatedServiceSlugs: ['brand-activations', 'promotional-campaigns', 'event-staffing'],
    sections: [
      {
        heading: '1. Define the Venue & Audience Context First',
        body: 'A mall atrium activation, a corporate IT park desk, and a gated residential society kiosk each require distinct communication styles and attire. Before sourcing promotional personnel, clarify whether your audience is browsing with family, commuting between meetings, or attending an industry trade showcase.',
        bullets: [
          'Shopping malls & high streets: energetic, approachable promoters trained in quick hooks and sample/voucher handoffs.',
          'Corporate parks & B2B expos: articulate, formally dressed brand ambassadors comfortable explaining product or service specifications.',
          'Residential societies & community hubs: courteous family-friendly outreach teams fluent in local regional languages.',
        ],
      },
      {
        heading: '2. Build a Clear Pre-Shift Briefing Checklist',
        body: 'Untrained temporary staff dilute brand perception. Every promoter deployment should begin with a structured briefing covering your brand tone, core product points, do’s and don’ts, and escalation contacts.',
        bullets: [
          'Three concise talking points every promoter must communicate accurately.',
          'Uniform, badge, and grooming expectations matched to the venue environment.',
          'Consent-based enquiry capture etiquette when collecting prospective customer details.',
        ],
      },
      {
        heading: '3. Plan On-Ground Coordination & Shift Continuity',
        body: 'Consistent execution relies on clear shift handovers, punctual reporting, and active on-ground coordination so brand managers can focus on campaign outcomes rather than day-of logistics.',
      },
    ],
  },
  {
    slug: 'retail-product-sampling-execution-guide',
    status: 'published',
    publishedAt: '2026-12-09',
    authorName: 'Rekha Pandre',
    authorRole: 'Founder & Brand Activation Consultant',
    authorUrl: '/founder',
    title: 'In-Store Retail Product Sampling: Execution, Hygiene & Shopper Engagement',
    seoTitle: 'In-Store Retail Product Sampling Execution Guide | Shre Dhruti Agency',
    seoDescription:
      'Learn how FMCG and consumer brands structure supermarket sampling, shopper engagement, and store-opening promotions for real retail impact.',
    category: 'Retail & Sampling',
    readTime: '4 min read',
    summary:
      'Point-of-purchase sampling turns passive supermarket aisles into direct product discovery moments. Here is how disciplined staffing elevates in-store retail campaigns.',
    relatedServiceSlugs: ['retail-promotions', 'product-launches', 'promotional-campaigns'],
    sections: [
      {
        heading: '1. Point-of-Purchase Readiness & Hygiene Standards',
        body: 'For food, beverage, and personal care sampling in supermarkets and modern trade stores, shopper trust depends heavily on presentation and cleanliness. Promoters must maintain tidy sampling trays, clean gloves/caps where required, and organised product stock.',
      },
      {
        heading: '2. Conversational Engagement Without Disrupting Store Flow',
        body: 'Effective retail promoters invite shoppers warmly without blocking aisles or pressuring passers-by. Short, helpful product introductions paired with clear offer signage help shoppers decide naturally at the shelf.',
        bullets: [
          'Position sampling stations near high-visibility category aisles or store entrances.',
          'Keep sample portions, leaflets, and trial packs neatly replenished throughout peak hours.',
          'Coordinate store openings with welcoming hosts who guide walk-in customers to key sections.',
        ],
      },
      {
        heading: '3. Aligning Store Teams With Campaign Objectives',
        body: 'Whether the goal is driving taste trials for an FMCG snack, distributing vouchers for a dessert outlet, or welcoming opening-day apparel shoppers, clear coordination with store managers keeps every shift smooth.',
      },
    ],
  },
  {
    slug: 'exhibition-staffing-and-lookwalker-btl-guide',
    status: 'published',
    publishedAt: '2026-12-09',
    authorName: 'Rekha Pandre',
    authorRole: 'Founder & Brand Activation Consultant',
    authorUrl: '/founder',
    title: 'Exhibition Booth Staffing & Outdoor Lookwalker Campaigns: Operational Checklist',
    seoTitle: 'Exhibition Staffing & Lookwalker BTL Guide | Shre Dhruti Agency',
    seoDescription:
      'Operational guide to staffing trade show booths and running high-visibility lookwalker, branded bike, and pamphlet campaigns in Indian cities.',
    category: 'BTL & Exhibitions',
    readTime: '4 min read',
    summary:
      'From B2B exhibition pavilions to high-footfall street lookwalkers and branded bike formations, outdoor and trade formats succeed when visibility is backed by disciplined field execution.',
    relatedServiceSlugs: ['exhibitions-events', 'btl-marketing', 'lead-generation'],
    sections: [
      {
        heading: '1. Preparing Exhibition Booth Personnel for B2B Visitors',
        body: 'Trade show attendees evaluate brands within seconds of approaching a pavilion. Uniformed booth staff must greet visitors promptly, qualify enquiries politely, and route technical buyers to brand specialists.',
        bullets: [
          'Assign clear booth zones: reception welcome, demo assistance, and lead registration.',
          'Equip staff with concise product one-pagers and visitor registration workflows.',
        ],
      },
      {
        heading: '2. Structuring High-Footfall Lookwalker & Branded Bike Routes',
        body: 'Outdoor BTL formats such as backlit lookwalkers, oversized branded bag walks, and motorcycle formations work best when scheduled around peak evening or market footfall along carefully selected corridors.',
        bullets: [
          'Select high-visibility retail streets, coaching hubs, and mall approaches.',
          'Pair visual signage with courteous pamphlet or offer-card handoffs so passers-by take action.',
        ],
      },
      {
        heading: '3. Connecting Offline Visibility to Direct Enquiries',
        body: 'Include clear call-to-action details—such as store location, QR/offer codes, or WhatsApp contact numbers—on every board and leaflet so offline visibility translates into measurable store visits or enquiries.',
      },
    ],
  },
];

export const publishedInsights = insightsData.filter(
  (article) => article.status === 'published',
);

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return publishedInsights.find((article) => article.slug === slug);
}

/**
 * High-priority B2B editorial drafts prepared for client review and sign-off.
 * These remain excluded from live routes, generateStaticParams, and sitemap.xml
 * until approved and promoted to status: 'published' in insightsData.
 */
export const draftInsightsForApproval: InsightArticle[] = [
  {
    slug: 'how-to-choose-event-staffing-agency-india',
    status: 'draft',
    publishedAt: '2026-12-15',
    authorName: 'Rekha Pandre',
    authorRole: 'Founder & Brand Activation Consultant',
    authorUrl: '/founder',
    title: 'How to Choose an Event Staffing Agency in India: A B2B Procurement Checklist',
    seoTitle: 'How to Choose an Event Staffing Agency in India | Shre Dhruti Agency',
    seoDescription:
      'A practical B2B procurement checklist for marketing and event teams evaluating event staffing agencies across Indian cities.',
    category: 'Event Staffing',
    readTime: '6 min read',
    summary:
      'Key operational, briefing, supervision, and multi-city coordination criteria corporate buyers should verify before appointing an event staffing partner in India.',
    sections: [
      {
        heading: '1. Verify Local Talent Sourcing vs Sub-Contracting Chains',
        body: 'Ask how promoters, brand ambassadors, and emcees are sourced in each city and who conducts pre-event briefings and attendance checks.',
        bullets: [
          'Confirm city-level supervisor accountability on show days',
          'Clarify replacement protocols for last-minute drop-outs',
          'Align grooming, uniform, and language proficiency requirements upfront',
        ],
      },
      {
        heading: '2. Evaluate Reporting Discipline and Field Accountability',
        body: 'Reliable event staffing partners provide structured shift handovers, photo/attendance logs, and clear escalation paths during live activations.',
      },
    ],
    relatedServiceSlugs: [
      'event-staffing-promotional-manpower',
      'corporate-events-exhibitions',
    ],
  },
  {
    slug: 'how-to-organise-in-store-promotional-campaign',
    status: 'draft',
    publishedAt: '2026-12-22',
    authorName: 'Rekha Pandre',
    authorRole: 'Founder & Brand Activation Consultant',
    authorUrl: '/founder',
    title: 'How to Organise an In-Store Promotional Campaign Across Modern Trade & Malls',
    seoTitle: 'How to Organise an In-Store Promotional Campaign | Shre Dhruti Agency',
    seoDescription:
      'Step-by-step framework for planning retail permissions, kiosk placement, promoter scripts, and stock coordination for in-store promotions.',
    category: 'Retail Activation',
    readTime: '6 min read',
    summary:
      'A structured operational guide covering store permissions, weekend footfall scheduling, promoter training, and stock reconciliation for Indian retail campaigns.',
    sections: [
      {
        heading: '1. Secure Store Permissions and Kiosk Specifications Early',
        body: 'Modern trade chains and malls enforce strict timing, power, and branding guidelines that must be cleared before crew deployment.',
      },
      {
        heading: '2. Match Shift Timings to Peak Retail Footfall',
        body: 'Structuring promoter shifts around evening and weekend shopping peaks improves engagement efficiency and reduces idle hours.',
      },
    ],
    relatedServiceSlugs: [
      'mall-kiosk-activations',
      'retail-in-store-promotions',
      'product-sampling-campaigns',
    ],
  },
  {
    slug: 'what-to-consider-before-hiring-promotional-staff',
    status: 'draft',
    publishedAt: '2026-12-29',
    authorName: 'Rekha Pandre',
    authorRole: 'Founder & Brand Activation Consultant',
    authorUrl: '/founder',
    title: 'What Businesses Should Consider Before Hiring Promotional Staff',
    seoTitle: 'Before Hiring Promotional Staff: B2B Checklist | Shre Dhruti Agency',
    seoDescription:
      'Essential considerations for brand managers before hiring promotional manpower: briefing depth, regional language fit, supervision, and compliance.',
    category: 'Promotional Manpower',
    readTime: '5 min read',
    summary:
      'Avoid common BTL staffing pitfalls by aligning brand scripts, regional language fluency, supervisor ratios, and daily reporting standards before launch.',
    sections: [
      {
        heading: '1. Define the Exact On-Ground Role Beyond Headcount',
        body: 'Product demonstration, lead capture, crowd management, and sampling require different skill profiles and briefing depth.',
      },
      {
        heading: '2. Build Supervisor-to-Promoter Ratios Into the Plan',
        body: 'On-site supervision ensures consistent brand representation, punctuality, and accurate end-of-day stock and lead reporting.',
      },
    ],
    relatedServiceSlugs: [
      'event-staffing-promotional-manpower',
      'btl-marketing-campaigns',
    ],
  },
];
