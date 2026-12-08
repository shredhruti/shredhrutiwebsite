export const siteConfig = {
  brandName: 'Shre Dhruti Agency',
  descriptor: 'Brand Promotions | Campaigns | Event Staffing',
  founderName: 'Rekha Pandre',
  founderTitle: 'Founder & Brand Activation Consultant',
  email: 'Shredhruti@gmail.com',
  phoneDisplay: '+91 86883 21599',
  phoneHref: 'tel:+918688321599',
  defaultSeoTitle: 'Brand Activation & Event Staffing | Shre Dhruti Agency',
  defaultSeoDescription:
    'Explore promotional staffing, retail campaigns, brand activations and event support from Shre Dhruti Agency.',
  // Set via NEXT_PUBLIC_SITE_URL when production domain is confirmed
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || '',
  isPreviewDeployment:
    process.env.VERCEL_ENV === 'preview' || process.env.NEXT_PUBLIC_NOINDEX === 'true',
} as const;
