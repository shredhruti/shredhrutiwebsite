import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Building2,
  ClipboardCheck,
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
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: companyData.aboutPage.seoTitle,
  description: companyData.aboutPage.seoDescription,
  path: '/about',
});

const manpowerCapabilities = [
  {
    title: 'Brand Ambassadors & Promoters',
    description: 'Brand-aligned promoters for malls, retail markets, and high-footfall zones.',
    icon: Megaphone,
  },
  {
    title: 'Corporate Event Hosts & Ushers',
    description: 'Poised, uniformed hosts and hospitality teams for corporate summits and events.',
    icon: Sparkles,
  },
  {
    title: 'Retail & In-Store Sampling Teams',
    description: 'Trained demonstrators driving product trials and shopper conversations in-store.',
    icon: Store,
  },
  {
    title: 'Product Launch & Roadshow Crews',
    description: 'Coordinated on-ground teams for store openings and multi-city launches.',
    icon: Rocket,
  },
  {
    title: 'Exhibition & Trade Show Staff',
    description: 'Prepared booth personnel managing visitor welcomes and floor support.',
    icon: Building2,
  },
  {
    title: 'Lead Generation Personnel',
    description: 'Courteous representatives supporting enquiries and consent-based interest capture.',
    icon: ClipboardCheck,
  },
] as const;

export default function AboutPage() {
  const { aboutPage } = companyData;

  return (
    <>
      {/* 1. Deep-Emerald Photography-Led Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#0A4E37] bg-gradient-to-br from-[#06452F] via-[#073D2D] to-[#042D20] py-6 text-[#FAF8F2] sm:py-7 lg:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(198,161,59,0.16)_0%,transparent_70%)]"
        />

        <Container className="relative z-10 px-5 sm:px-6 lg:px-10">
          <div className="[&_a]:text-[#FAF8F2]/75 [&_a:hover]:text-[#DFC47B] [&_li:last-child]:text-[#DFC47B] [&_svg]:text-[#FAF8F2]/45">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
          </div>

          <div className="mt-3 grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-[#C6A13B]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC47B]">
                  About Shre Dhruti Agency
                </p>
              </div>

              <h1 className="mt-2 font-editorial text-[clamp(2rem,3.5vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#FAF8F2]">
                People at the heart of{' '}
                <em className="font-normal italic text-[#DFC47B]">every campaign.</em>
              </h1>

              <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-[#FAF8F2]/85 sm:text-[16px]">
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
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#06452F]/85 px-3.5 py-2.5 backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4 sm:px-4">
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

      {/* 2. Meet Our Founder — Positioned Directly Under About Hero */}
      <FounderSection surface="warm" showStoryLink={false} />

      {/* 3. Balanced Purpose, Approach & Manpower Capabilities */}
      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-9">
        <Container className="px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left: Purpose, Approach, Mission & Vision */}
            <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
              <div>
                <SectionEyebrow>Purpose &amp; Approach</SectionEyebrow>
                <h2 className="mt-2 font-editorial text-[clamp(1.75rem,2.7vw,2.35rem)] font-medium leading-[1.14] text-[#17231E]">
                  Trained manpower.{' '}
                  <em className="font-normal italic text-[#917221]">Dependable execution.</em>
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#65736B] sm:text-[15px]">
                  {aboutPage.approach.description}
                </p>
              </div>

              <div className="space-y-3.5 border-l-2 border-[#C6A13B]/65 pl-4">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#917221]">
                    {aboutPage.mission.label}
                  </p>
                  <p className="mt-0.5 text-[14px] leading-[1.58] text-[#17231E]">
                    {aboutPage.mission.description}
                  </p>
                </div>

                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#06452F]">
                    {aboutPage.vision.label}
                  </p>
                  <p className="mt-0.5 text-[14px] leading-[1.58] text-[#65736B]">
                    {aboutPage.vision.description}
                  </p>
                </div>
              </div>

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

            {/* Right: Cardless 2-Column Manpower & Staffing Directory + Bottom Action Bar */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCD6C6] pb-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#917221]">
                    Manpower &amp; Staffing Capabilities
                  </p>
                  <Link
                    href="/join-our-team"
                    className="group inline-flex items-center gap-1 text-[13px] font-semibold text-[#06452F] transition-colors hover:text-[#917221]"
                  >
                    <span>Join Our Team</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[#E8E4D8] border-b border-[#DCD6C6] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                  {manpowerCapabilities.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-3.5 border-b border-[#E8E4D8] py-3.5 last:border-b-0 sm:px-5 sm:odd:pl-0 sm:even:pr-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
                      >
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6DFCE] bg-[#FAF8F2] text-[#06452F]">
                          <Icon className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[14.5px] font-semibold leading-snug text-[#17231E]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-[13px] leading-[1.5] text-[#65736B]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Anchored Bottom Staffing Action Strip (Eliminates vertical baseline mismatch) */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DEC9] bg-[#FAF8F2] px-4 py-3">
                <p className="text-[13px] font-medium text-[#17231E]">
                  Need trained promoters, hosts, or event crew for an upcoming campaign?
                </p>
                <Link
                  href="/request-a-quote"
                  className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#06452F] px-4 py-2 text-[12.5px] font-semibold text-[#FAF8F2] transition-colors hover:bg-[#053725]"
                >
                  <span>Book Manpower</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#C6A13B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
