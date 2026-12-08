import { BadgeCheck, ShieldCheck, UsersRound } from 'lucide-react';

const leadershipValues = [
  {
    label: 'Reliability',
    detail: 'Consistent on-ground delivery',
    icon: ShieldCheck,
  },
  {
    label: 'People-first approach',
    detail: 'Carefully matched teams',
    icon: UsersRound,
  },
  {
    label: 'Commitment to quality',
    detail: 'Detail-driven coordination',
    icon: BadgeCheck,
  },
] as const;

/**
 * Cardless three-column editorial strip highlighting the founder's core
 * leadership values with hairline dividers and champagne-gold accents.
 */
export function LeadershipValues() {
  return (
    <ul
      aria-label="Core leadership values"
      className="grid grid-cols-1 divide-y divide-[#E3E2DA] border-y border-[#E3E2DA] py-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-5"
    >
      {leadershipValues.map(({ label, detail, icon: Icon }) => (
        <li
          key={label}
          className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0 sm:px-4 sm:py-0 sm:first:pl-0 sm:last:pr-0"
        >
          <Icon
            className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#917221]"
            strokeWidth={1.7}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-[13.5px] font-semibold leading-snug text-[#17231E]">{label}</p>
            <p className="mt-0.5 text-[12px] leading-snug text-[#65736B]">{detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
