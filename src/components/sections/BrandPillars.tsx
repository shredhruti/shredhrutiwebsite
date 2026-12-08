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
 * Cardless horizontal principles strip with hairline dividers and selective emerald/bronze accents.
 */
export function BrandPillars() {
  return (
    <div className="mt-7 border-t border-[#E1DDD2] pt-6 sm:mt-8 sm:pt-7 lg:mt-9">
      <div className="grid grid-cols-1 divide-y divide-[#E1DDD2] md:grid-cols-3 md:divide-y-0">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.number}
              className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0 md:border-l md:border-[#E1DDD2] md:py-0 md:pl-7 md:pr-5 md:first:border-l-0 md:first:pl-0 md:last:pr-0 lg:pl-8"
            >
              <Icon
                className="mt-1 h-[18px] w-[18px] shrink-0 text-[#85681C]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#85681C]">
                  {pillar.number}
                </p>
                <h3 className="mt-1 font-editorial text-[20px] font-medium leading-snug text-[#17231E] sm:text-[22px]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#65736B]">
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
