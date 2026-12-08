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
 * Architectural three-pillar principles strip with interactive elevation,
 * emerald/gold icon badges, and editorial numerals.
 */
export function BrandPillars() {
  return (
    <div className="mt-10 sm:mt-12 lg:mt-14">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3 lg:gap-6">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.number}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E0D3] bg-white/90 p-6 shadow-[0_2px_12px_rgba(6,69,47,0.03)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C6A13B]/60 hover:bg-white hover:shadow-[0_14px_32px_rgba(6,69,47,0.08)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6DFCE] bg-[#FAF8F2] text-[#06452F] transition-colors duration-300 group-hover:border-[#06452F] group-hover:bg-[#06452F] group-hover:text-[#FAF8F2]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} aria-hidden="true" />
                  </div>

                  <span className="font-editorial text-[20px] font-medium tracking-[0.06em] text-[#C6A13B]/80 transition-colors duration-300 group-hover:text-[#917221]">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="mt-4 font-editorial text-[21px] font-medium leading-snug text-[#17231E] sm:text-[22px]">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#65736B]">
                  {pillar.description}
                </p>
              </div>

              {/* Subtle bottom champagne-gold accent line */}
              <div
                aria-hidden="true"
                className="mt-5 h-[2px] w-10 rounded-full bg-[#C6A13B]/45 transition-all duration-300 group-hover:w-20 group-hover:bg-[#C6A13B]"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
