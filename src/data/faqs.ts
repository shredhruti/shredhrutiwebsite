import type { FaqItem } from '@/types';

export const faqsData: FaqItem[] = [
  {
    id: 'what-does-agency-do',
    question: 'What does Shre Dhruti Agency do?',
    answer:
      'We provide promotional manpower solutions and on-ground coordination for brand promotions, experiential activations, retail sampling, BTL campaigns, exhibitions, and corporate events across India.',
    featuredOnHome: true,
  },
  {
    id: 'what-is-brand-activation',
    question: 'What is brand activation?',
    answer:
      'Brand activation brings a brand directly to audiences through face-to-face experiences—such as mall kiosks, retail sampling, society outreach, and launch showcases—backed by trained promoters.',
    featuredOnHome: true,
  },
  {
    id: 'what-is-promotional-staffing',
    question: 'What is promotional staffing?',
    answer:
      'Promotional staffing involves sourcing, briefing, and coordinating brand ambassadors, product demonstrators, hosts, and lookwalkers to represent your brand accurately on the ground.',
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
    answer:
      'Use the Request a Quote page to format your campaign brief and send it directly via WhatsApp, or call +91 86883 21599.',
    featuredOnHome: true,
  },
  {
    id: 'what-details-to-share',
    question: 'What details should I share?',
    answer:
      'Share your campaign objective, target city or venue, preferred dates, role requirements (promoters, hosts, lookwalkers), and estimated headcount.',
  },
  {
    id: 'how-to-join-team',
    question: 'How can I join the team?',
    answer:
      'Submit your interest via WhatsApp on the Join Our Team page. Opportunities depend on active campaign schedules and role availability.',
  },
  {
    id: 'where-do-you-operate',
    question: 'Where do you operate?',
    answer:
      'We coordinate promotional staffing and brand activations across Hyderabad, Telangana, and major Indian markets including Bengaluru, Mumbai, Delhi NCR, Chennai, and Pune. Share your target city to confirm deployment.',
  },
  {
    id: 'how-to-contact',
    question: 'How can I contact you?',
    answer: 'Chat with us on WhatsApp or call +91 86883 21599, or email Shredhruti@gmail.com.',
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
