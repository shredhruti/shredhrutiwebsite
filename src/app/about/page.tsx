import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { companyData } from '@/data/company';
import { createPageMetadata } from '@/lib/metadata';
import { EditorialHero } from '@/components/ui/EditorialHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { BrandConnectionGraphic } from '@/components/sections/BrandConnectionGraphic';
import { BrandPillars } from '@/components/sections/BrandPillars';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: companyData.aboutPage.seoTitle,
  description: companyData.aboutPage.seoDescription,
  path: '/about',
});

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

      {/* Our Approach & Three Pillars */}
      <section className="border-b border-[#E3E2DA] bg-white py-10 sm:py-12 lg:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionEyebrow>How We Work</SectionEyebrow>
              <h2 className="mt-2.5 font-editorial text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.15] text-[#17231E]">
                {aboutPage.approach.title}
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[16px] leading-[1.7] text-[#65736B] sm:text-[17px]">
                {aboutPage.approach.description}
              </p>
            </div>
          </div>

          <BrandPillars />
        </Container>
      </section>

      {/* Mission & Vision (Proposed) */}
      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-10 sm:py-12 lg:py-14">
        <Container>
          <div className="overflow-hidden rounded-[12px] border border-[#E3E2DA] bg-[#E3E2DA]">
            <div className="grid grid-cols-1 gap-px md:grid-cols-2">
              <div className="bg-white p-6 sm:p-8 lg:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85681C]">
                  {aboutPage.mission.label}
                </p>
                <h2 className="mt-3 font-editorial text-[26px] font-medium text-[#17231E] sm:text-[30px]">
                  {aboutPage.mission.title}
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#65736B]">
                  {aboutPage.mission.description}
                </p>
              </div>

              <div className="bg-white p-6 sm:p-8 lg:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85681C]">
                  {aboutPage.vision.label}
                </p>
                <h2 className="mt-3 font-editorial text-[26px] font-medium text-[#17231E] sm:text-[30px]">
                  {aboutPage.vision.title}
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#65736B]">
                  {aboutPage.vision.description}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <Container>
          <SectionEyebrow>Principles</SectionEyebrow>
          <h2 className="mt-2.5 font-editorial text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.15] text-[#17231E]">
            {aboutPage.values.title}
          </h2>

          <div className="mt-7 overflow-hidden rounded-[12px] border border-[#E3E2DA] bg-[#E3E2DA]">
            <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
              {aboutPage.values.items.map((item, idx) => (
                <div key={item} className="bg-[#FAF9F5] p-6">
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#917221]">
                    0{idx + 1}
                  </span>
                  <p className="mt-3 font-editorial text-[20px] font-medium leading-snug text-[#17231E]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3E2DA] pt-6">
            <p className="text-[15px] text-[#65736B]">{aboutPage.values.closing}</p>
            <div className="flex flex-wrap gap-5">
              <Link
                href="/founder"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
              >
                <span>Meet the Founder</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/campaigns"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
              >
                <span>Explore Our Work</span>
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
