export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  serviceLabel: string;
  desktopPosition: string;
  tabletPosition: string;
  mobilePosition: string;
  overlayStrength: 'standard' | 'strong';
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'brand-promotions',
    src: '/images/hero/brand-promotions-hd.webp',
    alt: 'Illustrative promotional team engaging visitors at an on-ground brand activation booth',
    serviceLabel: 'Brand Promotions',
    desktopPosition: '68% 18%',
    tabletPosition: '66% 18%',
    mobilePosition: '82% 18%',
    overlayStrength: 'standard',
  },
  {
    id: 'automotive-promotions',
    src: '/images/hero/automotive-promotions-hd.webp',
    alt: 'Illustrative automotive showcase with promotional hosts presenting a vehicle',
    serviceLabel: 'Automotive Promotions',
    desktopPosition: '62% 18%',
    tabletPosition: '54% 18%',
    mobilePosition: '54% 22%',
    overlayStrength: 'strong',
  },
  {
    id: 'event-hosting',
    src: '/images/hero/event-hosting-hd.webp',
    alt: 'Illustrative event host speaking on stage in emerald and gold attire',
    serviceLabel: 'Event Hosting',
    desktopPosition: '68% 15%',
    tabletPosition: '65% 15%',
    mobilePosition: '64% 15%',
    overlayStrength: 'standard',
  },
  {
    id: 'event-staffing',
    src: '/images/hero/event-staffing-hd.webp',
    alt: 'Illustrative uniformed promotional and hospitality team in emerald suits',
    serviceLabel: 'Event Staffing',
    desktopPosition: '60% 16%',
    tabletPosition: '54% 16%',
    mobilePosition: '50% 16%',
    overlayStrength: 'strong',
  },
  {
    id: 'community-activations',
    src: '/images/hero/community-activations-hd.webp',
    alt: 'Illustrative community activation team interacting with families outdoors',
    serviceLabel: 'Community Activations',
    desktopPosition: '65% 18%',
    tabletPosition: '62% 18%',
    mobilePosition: '74% 18%',
    overlayStrength: 'standard',
  },
  {
    id: 'marketing-campaigns',
    src: '/images/hero/marketing-campaigns-hd.webp',
    alt: 'Illustrative live product launch stage with host and audience',
    serviceLabel: 'Marketing Campaigns',
    desktopPosition: '58% 20%',
    tabletPosition: '52% 20%',
    mobilePosition: '52% 20%',
    overlayStrength: 'standard',
  },
  {
    id: 'retail-promotions',
    src: '/images/hero/retail-promotions-hd.webp',
    alt: 'Illustrative retail promoter offering product samples inside a shopping mall',
    serviceLabel: 'Retail Promotions',
    desktopPosition: '66% 16%',
    tabletPosition: '64% 16%',
    mobilePosition: '76% 16%',
    overlayStrength: 'standard',
  },
];
