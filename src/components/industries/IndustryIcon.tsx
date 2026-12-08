import {
  BriefcaseBusiness,
  Building2,
  CarFront,
  Coffee,
  Gem,
  GraduationCap,
  HeartPulse,
  Monitor,
  Package,
  ShoppingBag,
  ShoppingCart,
  Trophy,
  type LucideIcon,
} from 'lucide-react';

const industryIconMap: Record<string, LucideIcon> = {
  'fmcg-consumer-goods': Package,
  'retail-shopping-malls': ShoppingBag,
  'food-beverages': Coffee,
  automobile: CarFront,
  education: GraduationCap,
  'healthcare-wellness': HeartPulse,
  'jewellery-fashion': Gem,
  'ecommerce-quick-commerce': ShoppingCart,
  'electronics-appliances': Monitor,
  'sports-entertainment': Trophy,
  'corporate-events': BriefcaseBusiness,
  'real-estate-communities': Building2,
};

interface IndustryIconProps {
  slug: string;
}

/**
 * Consistent 24px Lucide outline icon inside a warm ivory/champagne container.
 */
export function IndustryIcon({ slug }: IndustryIconProps) {
  const Icon = industryIconMap[slug] ?? BriefcaseBusiness;

  return (
    <span
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#F7F3E8] text-[#917221] transition-colors duration-300 ease-out group-hover:bg-[#EFE6CE] group-hover:text-[#06452F] motion-reduce:transition-none"
      aria-hidden="true"
    >
      <Icon className="h-6 w-6" strokeWidth={1.6} />
    </span>
  );
}
