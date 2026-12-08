import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Compass, Eye, UsersRound } from 'lucide-react';
import { companyData } from '@/data/company';
import { createPageMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FounderSection } from '@/components/sections/FounderSection';
import { BrandPillars } from '@/components/sections/BrandPillars';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: companyData.aboutPage.seoTitle,
  description: companyData.aboutPage.seoDescription,
  path: '/about',
});

const manpowerCapabilities = [
  {
    number: '01',
    title: 'Brand Ambassadors & Promoters',
    description:
      'Articulate, brand-aligned promoters representing your products in malls, markets, and high-footfall zones.',
  },
  {
    number: '02',
    title: 'Corporate Event Hosts & Ushers',
    description:
      'Poised, uniformed hosts and hospitality personnel for corporate summits, receptions, and formal gatherings.',
  },
  {
    number: '03',
    title: 'Retail & In-Store Sampling Teams',
    description:
      'Trained demonstrators driving product trials, shelf visibility, and shopper conversations inside retail stores.',
  },
  {
    number: '04',
    title: 'Product Launch & Roadshow Crews',
    description:
      'Energetic on-ground teams coordinated for store openings, mall showcases, and multi-city brand launches.',
  },
  {
    number: '05',
    title: 'Exhibition & Trade Show Staff',
    description:
      'Prepared booth personnel managing visitor welcomes, product walkthroughs, and exhibition floor support.',
  },
  {
    number: '06',
    title: 'Lead Generation Personnel',
    description:
      'Courteous representatives supporting customer enquiries and consent-based interest capture on tablets or forms.',
  },
] as const;

export default function AboutPage() {
  const { aboutPage } = companyData;

  return (
    <>
      {/* 1. Deep-Emerald Photography-Led Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#0A4E37] bg-gradient-to-br from-[#06452F] via-[#073D2D] to-[#042D20] py-7 text-[#FAF8F2] sm:py-9 lg:py-11">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.16)_0%,transparent_70%)]"
        />

        <Container className="relative z-10 px-5 sm:px-6 lg:px-10">
          <div className="[&_a]:text-[#FAF8F2]/75 [&_a:hover]:text-[#DFC47B] [&_li:last-child]:text-[#DFC47B] [&_svg]:text-[#FAF8F2]/45">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
          </div>

          <div className="mt-4 grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-[#C6A13B]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC47B]">
                  About Shre Dhruti Agency
                </p>
              </div>

              <h1 className="mt-2.5 font-editorial text-[clamp(2.1rem,3.8vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#FAF8F2]">
                People at the heart of{' '}
                <em className="font-normal italic text-[#DFC47B]">every campaign.</em>
              </h1>

              <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.68] text-[#FAF8F2]/85 sm:text-[16.5px]">
                {aboutPage.intro}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/request-a-quote"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C6A13B] px-6 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span>Request Manpower &amp; Staffing</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/campaigns"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span>Explore Our Work</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#C6A13B]/35 bg-[#042D20] shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
                <Image
                  src="/images/services/event-staffing.webp"
                  alt="Shre Dhruti Agency uniformed promotional and event manpower team welcoming guests"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  style={{ objectPosition: '55% 20%' }}
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#042D20]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#06452F]/85 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <UsersRound className="h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                    <span className="text-[12.5px] font-semibold text-[#FAF8F2]">
                      Dedicated Promotional &amp; Event Manpower
                    </span>
                  </div>
                  <span className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DFC47B] sm:inline">
                    Brand-Aligned Teams
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Manpower & Staffing Solutions — Cardless Editorial Grid */}
      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-7 sm:py-9 lg:py-10">
        <Container className="px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow>Manpower &amp; Staffing Solutions</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]">
                Trained promotional &amp; event{' '}
                <em className="font-normal italic text-[#917221]">manpower on demand.</em>
              </h2>
            </div>

            <Link
              href="/join-our-team"
              className="group inline-flex min-h-[40px] items-center gap-1.5 text-[14px] font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
            >
              <span>Join Our Promotional Team</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-6 border-y border-[#DCD6C6]">
            <div className="grid grid-cols-1 divide-y divide-[#E5E0D3] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-3">
              {manpowerCapabilities.map((item) => (
                <div
                  key={item.number}
                  className="border-b border-[#E5E0D3] px-1 py-5 last:border-b-0 sm:px-5 lg:[&:nth-last-child(-n+3)]:border-b-0"
                >
                  <span className="font-editorial text-[22px] font-medium text-[#C6A13B]">
                    {item.number}
                  </span>
                  <h3 className="mt-2 font-editorial text-[20px] font-medium leading-snug text-[#17231E]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#65736B]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Meet Our Founder — Rekha Pandre */}
      <FounderSection />

      {/* 4. Approach, Mission & Vision, and Core Values (Unified Light Editorial Band) */}
      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-7 sm:py-9 lg:py-10">
        <Container className="px-5 sm:px-6 lg:px-10">
          {/* Approach Header */}
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-5">
              <SectionEyebrow>How We Work</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.8rem,3vw,2.55rem)] font-medium leading-[1.12] text-[#17231E]">
                {aboutPage.approach.title}
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="border-l-2 border-[#C6A13B]/70 pl-4 text-[15.5px] leading-[1.68] text-[#17231E] sm:pl-5">
                {aboutPage.approach.description}
              </p>
            </div>
          </div>

          <BrandPillars />

          {/* Cardless Mission & Vision Editorial Split */}
          <div className="mt-8 grid grid-cols-1 divide-y divide-[#DCD6C6] border-y border-[#DCD6C6] md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="py-6 md:pr-8 lg:pr-10">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#917221]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>{aboutPage.mission.label}</span>
              </div>
              <h3 className="mt-2.5 font-editorial text-[26px] font-medium text-[#17231E] sm:text-[28px]">
                {aboutPage.mission.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.68] text-[#65736B]">
                {aboutPage.mission.description}
              </p>
            </div>

            <div className="py-6 md:pl-8 lg:pl-10">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#06452F]">
                <Eye className="h-4 w-4 text-[#917221]" aria-hidden="true" />
                <span>{aboutPage.vision.label}</span>
              </div>
              <h3 className="mt-2.5 font-editorial text-[26px] font-medium text-[#17231E] sm:text-[28px]">
                {aboutPage.vision.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.68] text-[#65736B]">
                {aboutPage.vision.description}
              </p>
            </div>
          </div>

          {/* Values Strip */}
          <div className="mt-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#917221]">
              Core Values
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {aboutPage.values.items.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-baseline gap-3 border-l-2 border-[#C6A13B]/65 bg-white/80 px-4 py-3.5"
                >
                  <span className="font-editorial text-[18px] font-medium text-[#917221]">
                    0{idx + 1}
                  </span>
                  <p className="text-[15px] font-semibold leading-snug text-[#17231E]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
