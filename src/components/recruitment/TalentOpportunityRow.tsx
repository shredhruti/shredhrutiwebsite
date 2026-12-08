import {
  Megaphone,
  MicVocal,
  ShoppingBag,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import type { TalentOpportunityItem } from '@/data/recruitment';

const opportunityIconMap: Record<TalentOpportunityItem['icon'], LucideIcon> = {
  megaphone: Megaphone,
  'mic-vocal': MicVocal,
  'users-round': UsersRound,
  'shopping-bag': ShoppingBag,
};

interface TalentOpportunityRowProps {
  opportunity: TalentOpportunityItem;
}

/**
 * Compact informational opportunity row representing potential areas of work
 * without misleading action arrows.
 */
export function TalentOpportunityRow({ opportunity }: TalentOpportunityRowProps) {
  const Icon = opportunityIconMap[opportunity.icon];

  return (
    <div className="group flex items-start gap-3.5 rounded-[10px] border border-[#E4DFD4] bg-white px-4 py-3.5 transition-colors duration-200 hover:border-[#C6A13B] hover:bg-[#FDFCF9] sm:px-5 sm:py-4">
      <span
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[9px] bg-[#F6F0E2] text-[#917221] transition-colors duration-200 group-hover:bg-[#EFE4CA] group-hover:text-[#06452F] sm:h-11 sm:w-11"
        aria-hidden="true"
      >
        <Icon className="h-5 w-5" strokeWidth={1.65} />
      </span>

      <div className="min-w-0">
        <h3 className="font-sans text-[16px] font-semibold leading-snug text-[#17231E] sm:text-[17px]">
          {opportunity.title}
        </h3>
        <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#65736B] sm:text-[14.5px]">
          {opportunity.description}
        </p>
      </div>
    </div>
  );
}
