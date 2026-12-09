import type { ClientBrand } from '@/types';

export interface ClientLogoMark {
  name: string;
  sector: string;
  logoSrc: string;
  campaignSlug?: string;
  href?: string;
  opticalSize: 'compact' | 'standard' | 'tall';
}

export const clientLogoMarks: ClientLogoMark[] = [
  {
    name: 'Himalaya',
    sector: 'Healthcare & Wellness',
    logoSrc: '/clients/himalaya.png',
    campaignSlug: 'himalaya-mothers-day',
    opticalSize: 'tall',
  },
  {
    name: 'IKEA',
    sector: 'Home & Retail',
    logoSrc: '/clients/ikea.jpg',
    campaignSlug: 'ikea-store-support',
    opticalSize: 'compact',
  },
  {
    name: 'Asian Paints',
    sector: 'Home & Decor',
    logoSrc: '/clients/asian-paints.png',
    href: '/campaigns',
    opticalSize: 'standard',
  },
  {
    name: 'PhonePe',
    sector: 'FinTech',
    logoSrc: '/clients/phonepe.png',
    href: '/campaigns',
    opticalSize: 'standard',
  },
  {
    name: 'upGrad',
    sector: 'EdTech',
    logoSrc: '/clients/upgrad.png',
    campaignSlug: 'upgrad-corporate-outreach',
    opticalSize: 'standard',
  },
  {
    name: 'Kushal’s',
    sector: 'Jewellery & Fashion',
    logoSrc: '/clients/kushals.png',
    campaignSlug: 'kushals-walking-activation',
    opticalSize: 'standard',
  },
  {
    name: 'Euler',
    sector: 'EV Mobility',
    logoSrc: '/clients/euler.png',
    campaignSlug: 'euler-stormev-showcase',
    opticalSize: 'compact',
  },
  {
    name: 'Mebaz',
    sector: 'Ethnic Fashion',
    logoSrc: '/clients/mebaz.png',
    campaignSlug: 'mebaz-festive-activation',
    opticalSize: 'tall',
  },
  {
    name: 'Kinder Creamy',
    sector: 'FMCG & Food',
    logoSrc: '/clients/kinder-creamy.jpg',
    campaignSlug: 'kinder-creamy-sampling',
    opticalSize: 'tall',
  },
  {
    name: 'Ibaco',
    sector: 'Food & Beverages',
    logoSrc: '/clients/ibaco.jpg',
    campaignSlug: 'ibaco-vouchers',
    opticalSize: 'standard',
  },
  {
    name: 'CMR Shopping Mall',
    sector: 'Shopping Malls',
    logoSrc: '/clients/cmr-shopping-mall.jpg',
    campaignSlug: 'cmr-bike-lookwalkers',
    opticalSize: 'tall',
  },
  {
    name: 'KTM',
    sector: 'Automobile',
    logoSrc: '/clients/ktm.png',
    campaignSlug: 'ktm-mall-launch',
    opticalSize: 'compact',
  },
  {
    name: 'Swiggy Instamart',
    sector: 'Quick Commerce',
    logoSrc: '/clients/instamart.png',
    campaignSlug: 'swiggy-instamart-community',
    opticalSize: 'standard',
  },
  {
    name: 'Reebok',
    sector: 'Sportswear',
    logoSrc: '/clients/reebok.png',
    campaignSlug: 'reebok-retail-promotion',
    opticalSize: 'compact',
  },
];

export const clientsData: ClientBrand[] = [
  {
    name: 'Himalaya',
    sector: 'Healthcare & Wellness',
    campaignSlug: 'himalaya-mothers-day',
    campaignSummary: 'Mother’s Day celebratory Mother & Baby hamper distribution.',
  },
  {
    name: 'Kinder Creamy',
    sector: 'FMCG & Food',
    campaignSlug: 'kinder-creamy-sampling',
    campaignSummary: 'Point-of-purchase supermarket sampling activation.',
  },
  {
    name: 'Ibaco',
    sector: 'Food & Beverages',
    campaignSlug: 'ibaco-vouchers',
    campaignSummary: 'Targeted promotional voucher distribution.',
  },
  {
    name: 'Orchids World School',
    sector: 'Education',
    campaignSlug: 'orchids-parent-outreach',
    campaignSummary: 'Gated-community parent outreach and admissions enquiries.',
  },
  {
    name: 'CMR Shopping Mall',
    sector: 'Retail & Shopping Malls',
    campaignSlug: 'cmr-bike-lookwalkers',
    campaignSummary: 'Branded bike lookwalkers across high-footfall city routes.',
  },
  {
    name: 'KTM',
    sector: 'Automobile',
    campaignSlug: 'ktm-mall-launch',
    campaignSummary: 'Mall launch showcase and showroom enquiry guidance.',
  },
  {
    name: 'Western Digital',
    sector: 'Technology & Exhibitions',
    campaignSlug: 'western-digital-exhibition',
    campaignSummary: 'Exhibition booth staffing and trade showcase visitor engagement.',
  },
  {
    name: 'Kushal’s',
    sector: 'Jewellery & Fashion',
    campaignSlug: 'kushals-walking-activation',
    campaignSummary: 'Walking brand activation with oversized branded bags.',
  },
  {
    name: 'Swiggy Instamart',
    sector: 'Quick Commerce',
    campaignSlug: 'swiggy-instamart-community',
    campaignSummary: 'Gated-community service introduction and promo code distribution.',
  },
];
