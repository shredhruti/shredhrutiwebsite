import { BadgeCheck, HeartHandshake, Sparkles } from 'lucide-react';
import { recruitmentData } from '@/data/recruitment';

const valueIcons = {
  'heart-handshake': HeartHandshake,
  sparkles: Sparkles,
  'badge-check': BadgeCheck,
} as const;

/**
 * Compact horizontal strip of supporting talent & collaboration values.
 */
export function TeamValues() {
  return (
    <ul
      aria-label="Team culture values"
      className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#E4DFD4] pt-5 sm:mt-8 sm:pt-6"
    >
      {recruitmentData.values.map((item) => {
        const Icon = valueIcons[item.icon];
        return (
          <li
            key={item.id}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#17231E] sm:text-[14.5px]"
          >
            <Icon className="h-[18px] w-[18px] shrink-0 text-[#917221]" strokeWidth={1.65} aria-hidden="true" />
            <span>{item.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
