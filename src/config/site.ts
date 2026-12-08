export const siteConfig = {
  brandName: 'Shre Dhruti Agency',
  descriptor: 'Brand Promotions | Campaigns | Event Staffing',
  founderName: 'Rekha Pandre',
  founderTitle: 'Founder & Brand Activation Consultant',
  email: 'Shredhruti@gmail.com',
  phoneDisplay: '+91 86883 21599',
  phoneHref: 'tel:+918688321599',
  whatsappNumber: '918688321599',
  whatsappHref:
    'https://wa.me/918688321599?text=Hello%20Shre%20Dhruti%20Agency%2C%20I%20would%20like%20to%20discuss%20a%20campaign%20or%20staffing%20requirement.',
  defaultSeoTitle: 'Brand Activation, Manpower & Event Staffing | Shre Dhruti Agency',
  defaultSeoDescription:
    'Shre Dhruti Agency provides promotional manpower solutions, brand activations, event staffing, retail sampling, product launches, and BTL campaigns across India.',
  defaultKeywords: [
    'Shre Dhruti Agency',
    'promotional staffing agency',
    'manpower solutions India',
    'event staffing agency',
    'brand activation agency',
    'BTL marketing agency Hyderabad',
    'retail sampling promoters',
    'product launch staffing',
    'exhibition booth staff',
    'lookwalkers and outdoor promotions',
    'on-ground lead generation',
  ],
  // Official production domain (overridable via NEXT_PUBLIC_SITE_URL)
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://shredhruti.com').replace(/\/+$/, ''),
  isPreviewDeployment:
    process.env.VERCEL_ENV === 'preview' || process.env.NEXT_PUBLIC_NOINDEX === 'true',
} as const;
