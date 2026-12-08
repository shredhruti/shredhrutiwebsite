import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  Building2,
  ClipboardCheck,
  Compass,
  Eye,
  Megaphone,
  Rocket,
  Sparkles,
  Store,
  UsersRound,
} from 'lucide-react';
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
    icon: Megaphone,
  },
  {
    number: '02',
    title: 'Corporate Event Hosts & Ushers',
    description:
      'Poised, uniformed hosts and hospitality personnel for corporate summits, receptions, and formal gatherings.',
    icon: Sparkles,
  },
  {
    number: '03',
    title: 'Retail & In-Store Sampling Teams',
    description:
      'Trained demonstrators driving product trials, shelf visibility, and shopper conversations inside retail stores.',
    icon: Store,
  },
  {
    number: '04',
    title: 'Product Launch & Roadshow Crews',
    description:
      'Energetic on-ground teams coordinated for store openings, mall showcases, and multi-city brand launches.',
    icon: Rocket,
  },
  {
    number: '05',
    title: 'Exhibition & Trade Show Staff',
    description:
      'Prepared booth personnel managing visitor welcomes, product walkthroughs, and exhibition floor support.',
    icon: Building2,
  },
  {
    number: '06',
    title: 'Lead Generation Personnel',
    description:
      'Courteous representatives supporting customer enquiries and consent-based interest capture on tablets or forms.',
    icon: ClipboardCheck,
  },
] as const;

export default function AboutPage() {
  const { aboutPage } = companyData;

  return (
    <>
      {/* 1. Deep-Emerald Photography-Led Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#0A4E37] bg-gradient-to-br from-[#06452F] via-[#073D2D] to-[#042D20] py-7 text-[#FAF8F2] sm:py-9 lg:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.16)_0%,transparent_70%)]"
        />

        <Container className="relative z-10 px-5 sm:px-6 lg:px-10">
          <div className="[&_a]:text-[#FAF8F2]/75 [&_a:hover]:text-[#DFC47B] [&_li:last-child]:text-[#DFC47B] [&_svg]:text-[#FAF8F2]/45">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
          </div>

          <div className="mt-4 grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-[#C6A13B]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC47B]">
                  About Shre Dhruti Agency
                </p>
              </div>

              <h1 className="mt-2.5 font-editorial text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#FAF8F2]">
                People at the heart of{' '}
                <em className="font-normal italic text-[#DFC47B]">every campaign.</em>
              </h1>

              <p className="mt-3.5 max-w-[56ch] text-[15px] leading-[1.68] text-[#FAF8F2]/85 sm:text-[16px]">
                {aboutPage.intro}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/request-a-quote"
                  className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-6 sm:text-[13.5px]"
                >
                  <span>Request Manpower &amp; Staffing</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/campaigns"
                  className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B] focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-[13.5px]"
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
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#C6A13B]/35 bg-[#042D20] shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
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
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#042D20]/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#06452F]/85 px-3.5 py-2.5 backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4 sm:px-4 sm:py-3">
                  <div className="flex items-center gap-2">
                    <UsersRound className="h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                    <span className="text-[12px] font-semibold text-[#FAF8F2] sm:text-[12.5px]">
                      Dedicated Promotional &amp; Event Manpower
                    </span>
                  </div>
                  <span className="hidden text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#DFC47B] sm:inline">
                    Brand-Aligned Teams
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Manpower & Staffing Solutions — Modern Icon Showcase */}
      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-7 sm:py-8 lg:py-9">
        <Container className="px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow>Manpower &amp; Staffing Solutions</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.75rem,2.9vw,2.55rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#17231E]">
                Trained promotional &amp; event{' '}
                <em className="font-normal italic text-[#917221]">manpower on demand.</em>
              </h2>
            </div>

            <Link
              href="/join-our-team"
              className="group inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D9D3C4] bg-white px-4 text-[13px] font-semibold text-[#06452F] transition-colors hover:border-[#C6A13B]/70 hover:text-[#917221]"
            >
              <span>Join Our Promotional Team</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {manpowerCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5E0D3] bg-white p-5 shadow-[0_2px_10px_rgba(6,69,47,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A13B]/60 hover:shadow-[0_12px_28px_rgba(6,69,47,0.07)] sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6DFCE] bg-[#FAF8F2] text-[#06452F] transition-colors duration-300 group-hover:border-[#06452F] group-hover:bg-[#06452F] group-hover:text-[#FAF8F2]">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} aria-hidden="true" />
                      </span>
                      <span className="font-editorial text-[20px] font-medium text-[#C6A13B]/80 transition-colors group-hover:text-[#917221]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-4 font-editorial text-[20px] font-medium leading-snug text-[#17231E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#65736B]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. Meet Our Founder — Rekha Pandre */}
      <FounderSection />

      {/* 4. Approach, Mission, Vision & Values */}
      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-7 sm:py-8 lg:py-9">
        <Container className="px-5 sm:px-6 lg:px-10">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-5">
              <SectionEyebrow>How We Work</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.75rem,2.9vw,2.5rem)] font-medium leading-[1.12] text-[#17231E]">
                {aboutPage.approach.title}
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="border-l-2 border-[#C6A13B]/70 pl-4 text-[15px] leading-[1.68] text-[#17231E] sm:pl-5 sm:text-[16px]">
                {aboutPage.approach.description}
              </p>
            </div>
          </div>

          <BrandPillars />

          {/* Mission & Vision Cards + Values Chips */}
          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#C6A13B]/30 bg-gradient-to-br from-[#06452F] via-[#073D2D] to-[#042D20] p-6 text-[#FAF8F2] shadow-[0_18px_44px_rgba(6,69,47,0.14)] sm:p-7 lg:col-span-6">
              <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC47B]">
                  {aboutPage.mission.label}
                </span>
                <Compass className="h-4 w-4 text-[#DFC47B]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-editorial text-[26px] font-medium text-[#FAF8F2]">
                {aboutPage.mission.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.68] text-[#FAF8F2]/85 sm:text-[15px]">
                {aboutPage.mission.description}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E0D3] bg-white p-6 shadow-[0_6px_20px_rgba(6,69,47,0.04)] sm:p-7 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#EFECE3] pb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#917221]">
                    {aboutPage.vision.label}
                  </span>
                  <Eye className="h-4 w-4 text-[#06452F]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-editorial text-[26px] font-medium text-[#17231E]">
                  {aboutPage.vision.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.68] text-[#65736B] sm:text-[15px]">
                  {aboutPage.vision.description}
                </p>
              </div>

              <div className="mt-5 border-t border-[#EFECE3] pt-4">
                <p className="mb-2.5 inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#917221]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Guided by Core Values</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {aboutPage.values.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#E5DEC9] bg-[#FAF8F2] px-3 py-1 text-[12px] font-medium text-[#17231E]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
