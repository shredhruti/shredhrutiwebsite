import type { NavItem } from '@/types';
import { servicesData } from './services';

export const headerNavigation: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    children: [
      {
        label: 'About Us',
        href: '/about',
        description: 'Our people-first approach to brand activations.',
      },
      {
        label: 'Meet the Founder',
        href: '/founder',
        description: 'Rekha Pandre, Founder & Brand Activation Consultant.',
      },
      {
        label: 'Join Our Team',
        href: '/join-our-team',
        description: 'Express interest in promotional & event staffing roles.',
      },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: servicesData.map((s) => ({
      label: s.title,
      href: `/services/${s.slug}`,
      description: s.overview,
    })),
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Our Work', href: '/campaigns' },
  { label: 'Clients', href: '/clients' },
  { label: 'Contact', href: '/contact' },
];

export const footerLinks = {
  company: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Meet the Founder', href: '/founder' },
    { label: 'Industries We Serve', href: '/industries' },
    { label: 'Campaign Portfolio', href: '/campaigns' },
    { label: 'Esteemed Clients', href: '/clients' },
    { label: 'Join Our Team', href: '/join-our-team' },
  ],
  services: servicesData.map((s) => ({
    label: s.title,
    href: `/services/${s.slug}`,
  })),
  support: [
    { label: 'Request a Quote', href: '/request-a-quote' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Frequently Asked Questions', href: '/faq' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Cookie Settings', href: '/cookies' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  ],
};
