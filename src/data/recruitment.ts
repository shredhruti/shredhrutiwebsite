export interface TalentOpportunityItem {
  id: string;
  title: string;
  description: string;
  icon: 'megaphone' | 'mic-vocal' | 'users-round' | 'shopping-bag';
}

export const recruitmentData = {
  eyebrow: 'JOIN OUR TEAM',
  headlinePrefix: 'Great experiences begin with ',
  headlineHighlight: 'great people.',
  description:
    'Bring your energy, talent and passion to real-world brand experiences. Express your interest in future opportunities across promotional campaigns, retail activations and live events.',
  cta: {
    label: 'Explore Opportunities',
    href: '/join-our-team',
  },
  opportunities: [
    {
      id: 'brand-promoters',
      title: 'Brand Promoters',
      description: 'Connect brands with audiences through engaging promotional activities.',
      icon: 'megaphone',
    },
    {
      id: 'event-hosts',
      title: 'Event Hosts',
      description: 'Bring energy and professionalism to live events and brand experiences.',
      icon: 'mic-vocal',
    },
    {
      id: 'campaign-personnel',
      title: 'Campaign Personnel',
      description: 'Support marketing campaigns and on-ground brand activations.',
      icon: 'users-round',
    },
    {
      id: 'retail-promoters',
      title: 'Retail Promoters',
      description: 'Engage shoppers through product demonstrations and promotional activities.',
      icon: 'shopping-bag',
    },
  ] satisfies TalentOpportunityItem[],
  values: [
    { id: 'culture', label: 'People-first culture', icon: 'heart-handshake' },
    { id: 'experiences', label: 'Diverse brand experiences', icon: 'sparkles' },
    { id: 'collaboration', label: 'Professional collaboration', icon: 'badge-check' },
  ] as const,
} as const;
