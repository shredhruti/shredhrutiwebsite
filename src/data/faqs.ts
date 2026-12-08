import type { FaqItem } from '@/types';

export const faqsData: FaqItem[] = [
  {
    id: 'what-does-agency-do',
    question: 'What does the agency do?',
    answer:
      'We provide manpower solutions and coordination for brand promotions, activations, marketing campaigns and events.',
    featuredOnHome: true,
  },
  {
    id: 'what-is-brand-activation',
    question: 'What is brand activation?',
    answer:
      'It is a marketing activity designed to connect audiences with a brand through direct experiences and interactions.',
    featuredOnHome: true,
  },
  {
    id: 'what-is-promotional-staffing',
    question: 'What is promotional staffing?',
    answer:
      'It involves sourcing suitable people to represent a brand during promotional activities.',
    featuredOnHome: true,
  },
  {
    id: 'support-launches',
    question: 'Can you support launches?',
    answer:
      'Product launches and store promotions are among the activities we support. Share your specific requirements.',
  },
  {
    id: 'provide-retail-promoters',
    question: 'Can you provide retail promoters?',
    answer:
      'Retail sampling and promotional staffing feature in our campaign experience. Discuss the role and location with us.',
    featuredOnHome: true,
  },
  {
    id: 'support-community-campaigns',
    question: 'Do you support community campaigns?',
    answer:
      'Our supplied portfolio includes gated-community outreach for education and quick commerce.',
  },
  {
    id: 'how-to-request-quote',
    question: 'How do I request a quote?',
    answer: 'Use the quote page to prepare an enquiry email or contact us directly.',
    featuredOnHome: true,
  },
  {
    id: 'what-details-to-share',
    question: 'What details should I share?',
    answer:
      'Campaign objectives, location, dates, audience and estimated personnel requirements are useful starting points.',
  },
  {
    id: 'how-to-join-team',
    question: 'How can I join the team?',
    answer:
      'Prepare an application email through Join Our Team. Opportunities depend on availability and project requirements.',
  },
  {
    id: 'where-do-you-operate',
    question: 'Where do you operate?',
    answer:
      'Contact us with your proposed campaign location to discuss feasibility; confirmed coverage is not yet published.',
  },
  {
    id: 'how-to-contact',
    question: 'How can I contact you?',
    answer: 'Call +91 86883 21599 or email Shredhruti@gmail.com.',
  },
];

export interface HomeFaqItem {
  id: string;
  number: string;
  question: string;
  answerBeforeLink: string;
  link?: {
    label: string;
    href: string;
  };
  answerAfterLink?: string;
}

export const homeFaqsData: HomeFaqItem[] = [
  {
    id: 'services-provided',
    number: '01',
    question: 'What services does Shre Dhruti Agency provide?',
    answerBeforeLink:
      'We provide promotional staffing, brand activations, marketing campaign support, retail promotions and professional event staffing.',
  },
  {
    id: 'staff-for-campaigns',
    number: '02',
    question: 'Can you provide staff for promotional campaigns?',
    answerBeforeLink:
      'We source suitable promotional personnel based on your campaign requirements, audience, location and staffing needs.',
  },
  {
    id: 'industries-supported',
    number: '03',
    question: 'Which industries do you support?',
    answerBeforeLink:
      'Our campaign experience includes consumer goods, retail, automotive, education, food and beverages, fashion and quick commerce.',
  },
  {
    id: 'launches-and-corporate-events',
    number: '04',
    question: 'Can you support product launches and corporate events?',
    answerBeforeLink:
      'We provide promotional personnel, hosts and on-ground event support based on individual project requirements.',
  },
  {
    id: 'request-campaign-quotation',
    number: '05',
    question: 'How can I request a campaign quotation?',
    answerBeforeLink: 'Visit our ',
    link: { label: 'Request a Quote', href: '/request-a-quote' },
    answerAfterLink:
      ' page and share your campaign requirements, preferred dates, location and staffing needs so we can understand your project.',
  },
  {
    id: 'join-promotional-team',
    number: '06',
    question: 'How can I join your promotional team?',
    answerBeforeLink: 'Visit our ',
    link: { label: 'Join Our Team', href: '/join-our-team' },
    answerAfterLink:
      ' page to express your interest in future promotional staffing, retail activation and event opportunities.',
  },
];
