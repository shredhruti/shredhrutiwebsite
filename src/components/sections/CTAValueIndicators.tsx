import { BadgeCheck, Target, UsersRound } from 'lucide-react';

const indicators = [
  { label: 'The Right People', icon: UsersRound },
  { label: 'Focused Execution', icon: Target },
  { label: 'Meaningful Connections', icon: BadgeCheck },
] as const;

/**
 * Three compact editorial value indicators displayed above the CTA buttons.
 */
export function CTAValueIndicators() {
  return (
    <ul
      aria-label="Agency commitments"
      className="grid grid-cols-3 divide-x divide-[#E3DFD3] text-center"
    >
      {indicators.map(({ label, icon: Icon }) => (
        <li key={label} className="flex flex-col items-center gap-2 px-2 sm:px-3">
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#917221] ring-1 ring-[#E3DFD3]"
            aria-hidden="true"
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} />
          </span>
          <span className="text-[12.5px] font-medium leading-snug text-[#17231E] sm:text-[13.5px]">
            {label}
          </span>
        </li>
      ))}
    </ul>
  );
}
