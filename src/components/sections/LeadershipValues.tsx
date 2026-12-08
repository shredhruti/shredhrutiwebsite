import { BadgeCheck, ShieldCheck, UsersRound } from 'lucide-react';

const leadershipValues = [
  { label: 'Reliability', icon: ShieldCheck },
  { label: 'People-first approach', icon: UsersRound },
  { label: 'Commitment to quality', icon: BadgeCheck },
] as const;

/**
 * Compact horizontal editorial strip highlighting the founder's three core
 * leadership values without repetitive feature cards.
 */
export function LeadershipValues() {
  return (
    <ul
      aria-label="Core leadership values"
      className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#E3E2DA] py-4"
    >
      {leadershipValues.map(({ label, icon: Icon }) => (
        <li key={label} className="inline-flex items-center gap-2 text-[14.5px] font-medium text-[#17231E]">
          <Icon className="h-[18px] w-[18px] shrink-0 text-[#917221]" strokeWidth={1.65} aria-hidden="true" />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
