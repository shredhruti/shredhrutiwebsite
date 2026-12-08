import type { ClientBrand } from '@/types';

export interface ClientLogoMark {
  name: string;
  logoSrc: string;
  campaignSlug?: string;
  opticalSize: 'compact' | 'standard' | 'tall';
}

export const clientLogoMarks: ClientLogoMark[] = [
  {
    name: 'Himalaya',
    logoSrc: '/clients/himalaya.png',
    campaignSlug: 'himalaya-mothers-day',
    opticalSize: 'tall',
  },
  {
    name: 'IKEA',
    logoSrc: '/clients/ikea.jpg',
    opticalSize: 'compact',
  },
  {
    name: 'Asian Paints',
    logoSrc: '/clients/asian-paints.png',
    opticalSize: 'standard',
  },
  {
    name: 'PhonePe',
    logoSrc: '/clients/phonepe.png',
    opticalSize: 'standard',
  },
  {
    name: 'upGrad',
    logoSrc: '/clients/upgrad.png',
    opticalSize: 'standard',
  },
  {
    name: 'Kushal’s',
    logoSrc: '/clients/kushals.png',
    campaignSlug: 'kushals-walking-activation',
    opticalSize: 'standard',
  },
  {
    name: 'Euler',
    logoSrc: '/clients/euler.png',
    opticalSize: 'compact',
  },
  {
    name: 'Mebaz',
    logoSrc: '/clients/mebaz.png',
    opticalSize: 'tall',
  },
  {
    name: 'Kinder Creamy',
    logoSrc: '/clients/kinder-creamy.jpg',
    campaignSlug: 'kinder-creamy-sampling',
    opticalSize: 'tall',
  },
  {
    name: 'Ibaco',
    logoSrc: '/clients/ibaco.jpg',
    campaignSlug: 'ibaco-vouchers',
    opticalSize: 'standard',
  },
  {
    name: 'CMR Shopping Mall',
    logoSrc: '/clients/cmr-shopping-mall.jpg',
    campaignSlug: 'cmr-bike-lookwalkers',
    opticalSize: 'tall',
  },
  {
    name: 'KTM',
    logoSrc: '/clients/ktm.png',
    campaignSlug: 'ktm-mall-launch',
    opticalSize: 'compact',
  },
  {
    name: 'Swiggy Instamart',
    logoSrc: '/clients/instamart.png',
    campaignSlug: 'swiggy-instamart-community',
    opticalSize: 'standard',
  },
  {
    name: 'Reebok',
    logoSrc: '/clients/reebok.png',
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
    name: 'Kelvinator',
    sector: 'Consumer Electronics & Appliances',
    campaignSlug: 'kelvinator-festive-promotion',
    campaignSummary: 'Festive store welcome hosts and traditional dhol performers.',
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
