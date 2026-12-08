import {
  ServiceImageCard,
  type ServiceShowcaseItem,
} from '@/components/services/ServiceImageCard';

const homeServices: ServiceShowcaseItem[] = [
  {
    number: '01',
    slug: 'brand-activations',
    title: 'Brand Activations',
    description:
      'Create meaningful connections between brands and audiences through engaging real-world experiences.',
    imageSrc: '/images/services/brand-activations.webp',
    imageAlt: 'Brand ambassador presenting products at an experiential mall activation booth',
    objectPosition: '50% 24%',
  },
  {
    number: '02',
    slug: 'promotional-campaigns',
    title: 'Promotional Campaigns',
    description:
      'Bring marketing campaigns to life with professional promotional teams and targeted audience engagement.',
    imageSrc: '/images/services/promotional-campaigns.webp',
    imageAlt: 'Promotional team engaging customers and sharing campaign products in a commercial space',
    objectPosition: '55% 22%',
  },
  {
    number: '03',
    slug: 'event-staffing',
    title: 'Event Staffing',
    description:
      'Professional hosts, promoters and support personnel for corporate and live events.',
    imageSrc: '/images/services/event-staffing.webp',
    imageAlt: 'Uniformed corporate event hosts welcoming guests at a reception desk',
    objectPosition: '55% 20%',
  },
  {
    number: '04',
    slug: 'retail-promotions',
    title: 'Retail & In-store Promotions',
    description:
      'Engage shoppers through product sampling, demonstrations and promotional interactions.',
    imageSrc: '/images/services/retail-promotions.webp',
    imageAlt: 'Promotional staff conducting in-store product sampling with a shopper',
    objectPosition: '50% 20%',
  },
  {
    number: '05',
    slug: 'product-launches',
    title: 'Product & Store Launches',
    description:
      'Make new product introductions and store launches engaging and memorable.',
    imageSrc: '/images/services/product-launches.webp',
    imageAlt: 'Brand presenter unveiling a new product collection before an applauding audience',
    objectPosition: '50% 22%',
  },
  {
    number: '06',
    slug: 'community-activations',
    title: 'Community Activations',
    description:
      'Connect with audiences through targeted residential and community campaigns.',
    imageSrc: '/images/services/community-activations.webp',
    imageAlt: 'Community outreach representative engaging a family inside a residential society',
    objectPosition: '50% 24%',
  },
  {
    number: '07',
    slug: 'btl-marketing',
    title: 'BTL & Outdoor Promotions',
    description:
      'Reach audiences through creative, targeted on-ground promotional activities.',
    imageSrc: '/images/services/outdoor-promotions.webp',
    imageAlt: 'Outdoor promotional team engaging visitors at an open-air brand canopy',
    objectPosition: '50% 25%',
  },
  {
    number: '08',
    slug: 'exhibitions-events',
    title: 'Exhibitions & Event Support',
    description:
      'Professional personnel for exhibitions, trade shows and special events.',
    imageSrc: '/images/services/exhibitions-event-support.webp',
    imageAlt: 'Event support personnel assisting visitors at an exhibition trade booth',
    objectPosition: '50% 25%',
  },
  {
    number: '09',
    slug: 'lead-generation',
    title: 'On-ground Lead Generation',
    description:
      'Support customer enquiries and campaign-focused interest capture with consent.',
    imageSrc: '/images/services/lead-generation.webp',
    imageAlt: 'Representative assisting a family with tablet-based enquiry registration',
    objectPosition: '50% 22%',
  },
];

export function ServicesEditorialGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {homeServices.map((service) => (
        <ServiceImageCard
          key={service.slug}
          service={service}
          className="md:last:col-span-2 lg:last:col-span-1"
        />
      ))}
    </div>
  );
}
