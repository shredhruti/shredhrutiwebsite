import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { companyData } from '@/data/company';
import { createPageMetadata } from '@/lib/metadata';
import { EditorialHero } from '@/components/ui/EditorialHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { BrandConnectionGraphic } from '@/components/sections/BrandConnectionGraphic';
import { FounderSection } from '@/components/sections/FounderSection';
import { BrandPillars } from '@/components/sections/BrandPillars';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: companyData.aboutPage.seoTitle,
  description: companyData.aboutPage.seoDescription,
  path: '/about',
});

const valueIcons = [ShieldCheck, SlidersHorizontal, Award, HeartHandshake] as const;

export default function AboutPage() {
  const { aboutPage } = companyData;

  return (
    <>
      <EditorialHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
        eyebrow="About Shre Dhruti Agency"
        title={aboutPage.headline}
        description={aboutPage.intro}
        rightSlot={<BrandConnectionGraphic />}
      />

      {/* Meet Our Founder — Rekha Pandre */}
      <FounderSection />

      {/* Our Approach & Cardless Three Pillars */}
      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-7 sm:py-8 lg:py-10">
        <Container className="px-5 sm:px-6 lg:px-10">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-5">
              <SectionEyebrow>How We Work</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]">
                {aboutPage.approach.title}
              </h2>
              <div className="mt-3 h-[1.5px] w-12 bg-[#C6A13B]" aria-hidden="true" />
            </div>

            <div className="lg:col-span-7">
              <p className="border-l-2 border-[#C6A13B]/70 pl-4 text-[15.5px] leading-[1.68] text-[#17231E] sm:pl-5 sm:text-[17px]">
                {aboutPage.approach.description}
              </p>
            </div>
          </div>

          <BrandPillars />
        </Container>
      </section>

      {/* Mission & Vision — High-Contrast Emerald & Porcelain Split */}
      <section className="border-b border-[#E3E2DA] bg-white py-7 sm:py-8 lg:py-10">
        <Container className="px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {/* Mission — Deep Emerald Statement Panel */}
            <div className="relative overflow-hidden rounded-2xl border border-[#C6A13B]/30 bg-gradient-to-br from-[#06452F] via-[#073D2D] to-[#042D20] p-6 text-[#FAF8F2] shadow-[0_20px_50px_rgba(6,69,47,0.14)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.16)_0%,transparent_70%)]"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC47B]">
                    {aboutPage.mission.label}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C6A13B]/40 bg-white/[0.06] text-[#DFC47B]">
                    <Compass className="h-[17px] w-[17px]" strokeWidth={1.65} aria-hidden="true" />
                  </span>
                </div>

                <h2 className="mt-5 font-editorial text-[26px] font-medium leading-tight text-[#FAF8F2] sm:text-[30px]">
                  {aboutPage.mission.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-[#FAF8F2]/85 sm:text-[15.5px]">
                  {aboutPage.mission.description}
                </p>
              </div>
            </div>

            {/* Vision — Warm Porcelain Counterpart Panel */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E0D3] bg-[#FAF9F5] p-6 shadow-[0_8px_24px_rgba(6,69,47,0.04)] sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#E5E0D3] pb-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#917221]">
                    {aboutPage.vision.label}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6DFCE] bg-white text-[#06452F]">
                    <Eye className="h-[17px] w-[17px]" strokeWidth={1.65} aria-hidden="true" />
                  </span>
                </div>

                <h2 className="mt-5 font-editorial text-[26px] font-medium leading-tight text-[#17231E] sm:text-[30px]">
                  {aboutPage.vision.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-[#65736B] sm:text-[15.5px]">
                  {aboutPage.vision.description}
                </p>
              </div>

              <div className="mt-5 h-[2px] w-14 rounded-full bg-[#C6A13B]/60" aria-hidden="true" />
            </div>
          </div>
        </Container>
      </section>

      {/* Principles & Values — Cardless Architectural Ledger */}
      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-7 sm:py-8 lg:py-10">
        <Container className="px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <SectionEyebrow>Principles</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.12] text-[#17231E]">
                {aboutPage.values.title}
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-relaxed text-[#65736B] sm:text-[15px]">
              {aboutPage.values.closing}
            </p>
          </div>

          <div className="mt-6 border-y border-[#DCD6C6] sm:mt-7">
            <div className="grid grid-cols-1 divide-y divide-[#DCD6C6] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {aboutPage.values.items.map((item, idx) => {
                const Icon = valueIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={item}
                    className="group flex flex-col justify-between py-5 sm:px-5 sm:py-6 lg:first:pl-0 lg:last:pr-0"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-editorial text-[26px] font-medium leading-none text-[#C6A13B] transition-colors duration-300 group-hover:text-[#06452F]">
                        0{idx + 1}
                      </span>
                      <Icon
                        className="h-[18px] w-[18px] text-[#65736B] transition-colors duration-300 group-hover:text-[#917221]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-4 font-editorial text-[20px] font-medium leading-snug text-[#17231E] transition-colors duration-300 group-hover:text-[#06452F]">
                      {item}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[14.5px] font-medium text-[#65736B]">
              Interested in our campaigns or joining our promotional team?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/campaigns"
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#06452F] px-5 text-[13.5px] font-semibold text-[#FAF8F2] shadow-sm transition-all duration-200 hover:bg-[#053725] focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#C6A13B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/join-our-team"
                className="group inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#D9D3C4] bg-white px-5 text-[13.5px] font-semibold text-[#06452F] transition-all duration-200 hover:border-[#C6A13B]/70 hover:text-[#917221] focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <span>Join Our Team</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
