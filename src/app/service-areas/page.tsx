import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Globe2, MapPin } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Pan-India Service Areas & Hyderabad Activations | Shre Dhruti Agency',
  description:
    'Explore Shre Dhruti Agency’s promotional staffing, brand activation, and event manpower coverage across Hyderabad, Telangana, and major Indian markets.',
  path: '/service-areas',
});

const demonstratedHubs = [
  {
    region: 'Hyderabad & Telangana',
    detail:
      'Active campaign footprint across Secunderabad, Jubilee Hills, Kondapur, Kukatpally, Madhapur, Uppal, and Miyapur.',
    examples: [
      { label: "Kushal's Bag Activity (Secunderabad)", href: '/campaigns/kushals-walking-activation' },
      { label: 'Novotel Event Staffing (Kondapur)', href: '/campaigns/novotel-event-staffing' },
      { label: 'Decathlon Corporate Cricket (Madhapur)', href: '/campaigns/decathlon-corporate-cricket' },
      { label: 'Van Heusen Store Opening (Uppal)', href: '/campaigns/van-heusen-store-opening' },
    ],
  },
  {
    region: 'Bengaluru & Karnataka',
    detail:
      'Trade show pavilion staffing and corporate exhibition support for enterprise technology showcases.',
    examples: [
      { label: 'Western Digital Exhibition (Bengaluru)', href: '/campaigns/western-digital-exhibition' },
    ],
  },
  {
    region: 'Andhra Pradesh & Regional Markets',
    detail:
      'Community health camps, outreach canopies, and field staffing across Tier 2 and Tier 3 towns.',
    examples: [
      { label: 'Community Diabetes Medical Camp (Kurnool)', href: '/campaigns/diabetes-medical-camp' },
    ],
  },
] as const;

const regionalCoverage = [
  {
    zone: 'South India',
    markets:
      'Hyderabad, Warangal, Karimnagar, Nizamabad, Bengaluru, Mysuru, Chennai, Coimbatore, Kochi, Thiruvananthapuram, Visakhapatnam, Vijayawada, Kurnool, Tirupati',
  },
  {
    zone: 'West India',
    markets:
      'Mumbai, Navi Mumbai, Thane, Pune, Nagpur, Nashik, Ahmedabad, Surat, Vadodara, Rajkot, Jaipur, Udaipur, Jodhpur, Goa',
  },
  {
    zone: 'North India',
    markets:
      'Delhi NCR (New Delhi, Gurugram, Noida, Faridabad, Ghaziabad), Chandigarh, Ludhiana, Amritsar, Lucknow, Kanpur, Varanasi, Dehradun',
  },
  {
    zone: 'Central & East India',
    markets:
      'Indore, Bhopal, Raipur, Kolkata, Bhubaneswar, Cuttack, Patna, Ranchi, Jamshedpur, Guwahati',
  },
] as const;

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            path: '/service-areas',
            name: 'Pan-India Service Areas & Hyderabad Activations | Shre Dhruti Agency',
            description:
              'Explore Shre Dhruti Agency’s promotional staffing, brand activation, and event manpower coverage across Hyderabad, Telangana, and major Indian markets.',
          }),
          buildBreadcrumbSchema([
            { label: 'Home', href: '/' },
            { label: 'Service Areas' },
          ]),
        ]}
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Service Areas' }]}
        eyebrow="Operational Coverage"
        title="Hyderabad roots. Coordinated execution across India."
        description="Shre Dhruti Agency coordinates promotional staffing, brand activations, exhibitions, and field campaigns across Hyderabad, Telangana, and commercial markets across India."
        surface="emerald"
        rightSlot={
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
              Verified Deployment Approach
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#FAF8F2]/90">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                <span>Coordinated campaign staffing matched to local language &amp; venue context</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                <span>Single point of contact from briefing through on-ground execution</span>
              </li>
            </ul>
          </div>
        }
      >
        <Link
          href="/request-a-quote"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-6"
        >
          <span>Discuss City Coverage</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/service-areas/hyderabad-telangana"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B]"
        >
          <span>Hyderabad &amp; Telangana</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/services"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B]"
        >
          <span>Explore Services</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-9">
        <Container>
          <SectionEyebrow>Demonstrated Portfolio Footprint</SectionEyebrow>
          <h2 className="mt-2 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.15] text-[#17231E]">
            Recent on-ground execution highlights
          </h2>

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {demonstratedHubs.map((hub) => (
              <div
                key={hub.region}
                className="flex flex-col justify-between rounded-2xl border border-[#DFD8C6] bg-[#FAF9F5] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#7A5E14]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-editorial text-[21px] font-medium text-[#17231E]">
                      {hub.region}
                    </h3>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#2F3D36]">{hub.detail}</p>
                </div>

                <ul className="mt-4 space-y-2 border-t border-[#E3E2DA] pt-4 text-[13.5px]">
                  {hub.examples.map((ex) => (
                    <li key={ex.href}>
                      <Link
                        href={ex.href}
                        className="inline-flex items-center gap-1 font-semibold text-[#06452F] hover:text-[#7A5E14] hover:underline"
                      >
                        <span>{ex.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-6 sm:py-8 lg:py-9">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Pan-India Campaign Coordination</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.15] text-[#17231E]">
                Markets supported across Indian regions
              </h2>
            </div>
            <p className="max-w-[54ch] text-[14px] leading-relaxed text-[#2F3D36]">
              Campaigns are coordinated centrally based on project timelines, venue requirements,
              and local promoter availability across Tier 1, Tier 2, and Tier 3 cities.
            </p>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {regionalCoverage.map((item) => (
              <div
                key={item.zone}
                className="rounded-2xl border border-[#DFD8C6] bg-white p-6"
              >
                <div className="flex items-center gap-2">
                  <Globe2 className="h-4 w-4 shrink-0 text-[#06452F]" aria-hidden="true" />
                  <h3 className="font-editorial text-[21px] font-medium text-[#17231E]">
                    {item.zone}
                  </h3>
                </div>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#2F3D36]">{item.markets}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
