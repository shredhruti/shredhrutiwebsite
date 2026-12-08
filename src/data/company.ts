import type { ProcessStep, ValuePillar } from '@/types';

export const companyData = {
  homeHero: {
    eyebrow: 'YOUR BRAND. OUR PEOPLE.',
    headline: 'Where Brands Meet People.',
    subheadline: '',
    description:
      'Bringing brands to life through impactful promotions, marketing campaigns and professional event staffing.',
    primaryCta: { label: 'Request a Quote', href: '/request-a-quote' },
    secondaryCta: { label: 'Explore Our Work', href: '/campaigns' },
  },
  homeAbout: {
    eyebrow: 'About Shre Dhruti Agency',
    headline: 'People behind powerful brand experiences.',
    body: 'We connect brands with trained promotional manpower through brand activations, in-store sampling, BTL outdoor campaigns, and professional event staffing across India.',
    secondaryBody:
      'From flagship retail openings and mall launches to corporate summits and exhibitions, we turn campaign briefs into dependable on-ground experiences.',
    cta: { label: 'Discover Our Story', href: '/about' },
    strengths: [
      {
        number: '01',
        title: 'The Right People',
        description: 'Professional promotional staffing.',
      },
      {
        number: '02',
        title: 'Meaningful Activations',
        description: 'Campaign-focused engagement.',
      },
      {
        number: '03',
        title: 'Reliable Execution',
        description: 'Coordinated on-ground support.',
      },
    ],
  },
  homeWhyUs: {
    eyebrow: 'Why Shre Dhruti Agency',
    headline: 'The right people make all the difference.',
    pillars: [
      {
        title: 'Requirement-focused',
        description: 'Understand your objectives before sourcing personnel.',
      },
      {
        title: 'Reliability',
        description: 'A commitment to dependable coordination.',
      },
      {
        title: 'Adaptability',
        description: 'Respond to different campaign environments.',
      },
      {
        title: 'Quality',
        description: 'Focus on professional brand representation.',
      },
      {
        title: 'People-first',
        description: 'Connect suitable personnel with meaningful audience interactions.',
      },
    ] satisfies ValuePillar[],
  },
  homeProcess: {
    eyebrow: 'HOW WE WORK',
    headline: 'From your vision to real-world impact.',
    note: 'A thoughtful approach to every campaign, from the first conversation to the final review.',
    steps: [
      {
        stepNumber: '01',
        title: 'Understand',
        description: 'Understand your objectives, audience, location and campaign requirements.',
      },
      {
        stepNumber: '02',
        title: 'Source',
        description: 'Identify suitable promotional and event personnel aligned with your requirements.',
      },
      {
        stepNumber: '03',
        title: 'Prepare',
        description: 'Align team responsibilities, campaign expectations and operational requirements.',
      },
      {
        stepNumber: '04',
        title: 'Execute',
        description: 'Coordinate on-ground activities to bring the brand experience to life.',
      },
      {
        stepNumber: '05',
        title: 'Review',
        description: 'Discuss campaign execution, feedback and opportunities for improvement.',
      },
    ] satisfies ProcessStep[],
  },
  homeRecruitment: {
    eyebrow: 'Join Our Team',
    headline: 'Be the face behind meaningful brand experiences.',
    description:
      'Interested in promotional campaigns or event staffing? Express your interest in future opportunities.',
    cta: { label: 'Join Our Team', href: '/join-our-team' },
  },
  homeFinalCta: {
    eyebrow: 'Start a Conversation',
    headline: 'Your next great campaign starts here.',
    description:
      'Have a product launch, promotional campaign or event in mind? Share your requirements and explore how we can support your brand.',
    primaryCta: { label: 'Request a Quote', href: '/request-a-quote' },
    secondaryCta: { label: 'Contact Us', href: '/contact' },
  },
  aboutPage: {
    seoTitle: 'About Shre Dhruti Agency | People-First Promotions',
    seoDescription:
      'Learn about our approach to promotional manpower, campaign coordination and meaningful brand experiences.',
    headline: 'People at the heart of every campaign.',
    intro:
      'Every memorable brand experience begins with the right people on the ground. We provide dedicated manpower solutions for brand promotions, marketing campaigns, activations, and live events — from product launches and in-store promotions to exhibitions and special occasions, connecting brands with trained teams that bring ideas to life.',
    approach: {
      title: 'Our approach',
      description:
        'By taking time to understand each campaign’s unique requirements, sourcing well-matched personnel, and overseeing seamless on-ground coordination, we turn every activation into a dependable brand experience. Guided by reliability, adaptability, and a commitment to quality, we partner with brands to create meaningful audience connections.',
    },
    mission: {
      title: 'Mission',
      label: 'Our Mission',
      description:
        'To connect brands with suitable people and create meaningful on-ground experiences through reliable promotional staffing and coordination.',
    },
    vision: {
      title: 'Vision',
      label: 'Our Vision',
      description:
        'To become a trusted brand activation partner recognised for quality, professionalism and meaningful audience engagement.',
    },
    values: {
      title: 'Our values',
      items: [
        'Reliability in coordination',
        'Adaptability to campaign needs',
        'Commitment to quality',
        'Respect for people and audiences',
      ],
      closing:
        'Explore our campaign portfolio to see the variety of activities we support.',
    },
  },
  footer: {
    tagline:
      'Connecting brands with the right people through promotional staffing and on-ground campaign coordination.',
  },
} as const;
