import { Compass, ShieldCheck, Users } from 'lucide-react';

const pillars = [
  {
    number: '01',
    title: 'People first.',
    description:
      'Professional promotional teams suited to your brand and campaign requirements.',
    icon: Users,
  },
  {
    number: '02',
    title: 'Purposeful engagement.',
    description:
      'Meaningful activations designed around campaign objectives and audience interaction.',
    icon: Compass,
  },
  {
    number: '03',
    title: 'Dependable execution.',
    description:
      'Reliable coordination and professional support throughout on-ground activities.',
    icon: ShieldCheck,
  },
] as const;

/**
 * Cardless architectural three-pillar editorial strip with oversized serif
 * numerals, hairline dividers, and restrained champagne-gold hover accents.
 */
export function BrandPillars() {
  return (
    <div className="mt-10 border-t border-[#DCD6C6] pt-7 sm:mt-12 sm:pt-8 lg:mt-14">
      <div className="grid grid-cols-1 divide-y divide-[#DCD6C6] md:grid-cols-3 md:divide-x md:divide-y-0">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.number}
              className="group relative flex items-start gap-4 py-5 first:pt-0 last:pb-0 md:px-7 md:py-1 md:first:pl-0 md:last:pr-0 lg:px-8"
            >
              {/* Oversized Editorial Numeral + Subtle Icon */}
              <div className="flex shrink-0 flex-col items-center gap-2 pt-0.5">
                <span className="font-editorial text-[28px] font-medium leading-none tracking-[-0.02em] text-[#C6A13B] transition-colors duration-300 group-hover:text-[#06452F] sm:text-[32px]">
                  {pillar.number}
                </span>
                <Icon
                  className="h-4 w-4 text-[#65736B] transition-colors duration-300 group-hover:text-[#917221]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <h3 className="font-editorial text-[21px] font-medium leading-snug text-[#17231E] transition-colors duration-300 group-hover:text-[#06452F] sm:text-[22px]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#65736B]">
                  {pillar.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
