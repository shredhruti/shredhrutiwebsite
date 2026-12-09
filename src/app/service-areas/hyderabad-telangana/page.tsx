import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Hyderabad & Telangana Brand Activations | Shre Dhruti Agency',
  description:
    'Promotional staffing, BTL lookwalkers, corporate event crew, and retail activations across Hyderabad and Telangana.',
  path: '/service-areas/hyderabad-telangana',
  image: '/images/campaigns/other-approved-campaigns/novotel-event-staffing.jpg',
  imageAlt: 'Event staffing team deployed at Novotel in Kondapur, Hyderabad',
});

const hyderabadCampaigns = [
  {
    area: 'Secunderabad (Park Lane)',
    brand: "Kushal's Fashion Jewellery",
    format: 'Walking bag activation & high-street visibility',
    href: '/campaigns/kushals-walking-activation',
  },
  {
    area: 'Jubilee Hills (Road No. 36)',
    brand: 'Viyara Fine Silver Jewellery',
    format: 'Uniformed outdoor display-board promotion',
    href: '/campaigns/viyara-outdoor-promotion',
  },
  {
    area: 'Kondapur',
    brand: 'Novotel Hyderabad',
    format: 'Formal hospitality & corporate event staffing',
    href: '/campaigns/novotel-event-staffing',
  },
  {
    area: 'Madhapur (Knowledge City)',
    brand: 'Decathlon Corporate Cricket League',
    format: 'IT campus corporate engagement & lead capture',
    href: '/campaigns/decathlon-corporate-cricket',
  },
  {
    area: 'Kukatpally (Vivek Nagar)',
    brand: 'Miles Education',
    format: 'Backlit lookwalker & pamphlet distribution',
    href: '/campaigns/miles-education-lookwalker',
  },
  {
    area: 'Uppal',
    brand: 'Van Heusen Innerwear',
    format: 'Store opening & retail launch promotion team',
    href: '/campaigns/van-heusen-store-opening',
  },
  {
    area: 'Miyapur',
    brand: 'CMR Jewellery',
    format: 'Evening motorcycle backlit BTL promotion',
    href: '/campaigns/cmr-bike-lookwalkers',
  },
  {
    area: 'Chaderghat / Hyderabad',
    brand: 'CARE Hospitals',
    format: 'Community healthcare promotional outreach',
    href: '/campaigns/care-hospitals-promotion',
  },
] as const;

const telanganaMarkets = [
  'HITEC City, Madhapur, Gachibowli & Financial District (Nanakramguda, Raidurg)',
  'Jubilee Hills, Banjara Hills, Somajiguda, Punjagutta & Ameerpet Retail Zones',
  'Secunderabad, Begumpet, Tarnaka & Uppal Commercial Belts',
  'Kondapur, Kukatpally, Miyapur, Manikonda, Kokapet & Narsingi',
  'LB Nagar, Kompally, Medchal, Shamshabad & Patancheru',
  'Warangal, Hanamkonda, Karimnagar, Nizamabad & Khammam',
] as const;

export default function HyderabadTelanganaPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            path: '/service-areas/hyderabad-telangana',
            name: 'Hyderabad & Telangana Brand Activations | Shre Dhruti Agency',
            description:
              'Promotional staffing, BTL lookwalkers, corporate event crew, and retail activations across Hyderabad and Telangana.',
          }),
          buildBreadcrumbSchema([
            { label: 'Home', href: '/' },
            { label: 'Service Areas', href: '/service-areas' },
            { label: 'Hyderabad & Telangana' },
          ]),
        ]}
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Service Areas', href: '/service-areas' },
          { label: 'Hyderabad & Telangana' },
        ]}
        eyebrow="Regional Activation Hub"
        title="Promotional staffing & activations in Hyderabad and Telangana."
        description="Explore documented on-ground campaigns, retail launches, BTL lookwalkers, corporate park desks, and event staffing coordinated across Hyderabad and Telangana."
        surface="emerald"
        rightSlot={
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC47B]">
              Local Execution Strengths
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#FAF8F2]/90">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                <span>Telugu, Hindi, and English-fluent promotional &amp; event teams</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC47B]" aria-hidden="true" />
                <span>Proven execution across retail streets, IT campuses, hotels &amp; RWAs</span>
              </li>
            </ul>
          </div>
        }
      >
        <Link
          href="/request-a-quote"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A13B] px-5 text-[13.5px] font-semibold text-[#06452F] shadow-sm transition-all duration-200 hover:bg-[#D5B24C] sm:px-6"
        >
          <span>Request Hyderabad Staffing</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/service-areas"
          className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-[#FAF8F2] transition-colors hover:border-[#C6A13B] hover:text-[#DFC47B]"
        >
          <span>All Service Areas</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="border-b border-[#E3E2DA] bg-white py-6 sm:py-8 lg:py-9">
        <Container>
          <SectionEyebrow>Documented Hyderabad Campaigns</SectionEyebrow>
          <h2 className="mt-2 font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.15] text-[#17231E]">
            Verified on-ground work across Hyderabad neighbourhoods
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hyderabadCampaigns.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#DFD8C6] bg-[#FAF9F5] p-5 transition-colors hover:border-[#C6A13B] hover:bg-white"
              >
                <div>
                  <p className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A5E14]">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{item.area}</span>
                  </p>
                  <h3 className="mt-2 font-editorial text-[20px] font-medium text-[#17231E] group-hover:text-[#06452F]">
                    {item.brand}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#2F3D36]">
                    {item.format}
                  </p>
                </div>
                <p className="mt-4 inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.12em] text-[#06452F]">
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[#E3E2DA] bg-[#FAF9F5] py-6 sm:py-8 lg:py-9">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <SectionEyebrow>Telangana Commercial Corridors</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[clamp(1.55rem,2.5vw,2.1rem)] font-medium text-[#17231E]">
                Environments &amp; regional reach
              </h2>
              <ul className="mt-4 space-y-2.5">
                {telanganaMarkets.map((market) => (
                  <li
                    key={market}
                    className="flex items-center gap-2.5 rounded-xl border border-[#DFD8C6] bg-white px-4 py-3 text-[14.5px] font-medium text-[#17231E]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#06452F]" aria-hidden="true" />
                    <span>{market}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#DFD7C2] bg-white p-6 sm:p-7 lg:col-span-6">
              <SectionEyebrow>Core Services in Telangana</SectionEyebrow>
              <h2 className="mt-2 font-editorial text-[22px] font-medium text-[#17231E]">
                Explore tailored disciplines
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#2F3D36]">
                Whether you are launching a showroom, staffing a corporate event, or running
                outdoor lookwalkers and community sampling across Telangana, select a discipline
                below or request a custom brief.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: 'Brand Activations', href: '/services/brand-activations' },
                  { label: 'Event Staffing', href: '/services/event-staffing' },
                  { label: 'BTL & Lookwalkers', href: '/services/btl-marketing' },
                  { label: 'Retail Promotions', href: '/services/retail-promotions' },
                  { label: 'Community Activations', href: '/services/community-activations' },
                  { label: 'Exhibitions', href: '/services/exhibitions-events' },
                ].map((svc) => (
                  <Link
                    key={svc.href}
                    href={svc.href}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DCD4BE] bg-[#FAF8F2] px-3.5 py-1.5 text-[13px] font-semibold text-[#17231E] hover:border-[#06452F] hover:text-[#06452F]"
                  >
                    <span>{svc.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-[#E3DCC8] bg-[#FAF9F5] p-4 sm:p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A5E14]">
                  For Outstation Event Organisers
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#2F3D36]">
                  Marketing teams and event agencies based in Mumbai, Pune, Delhi NCR, Bengaluru,
                  Chennai, or Kolkata planning activations in Hyderabad can coordinate briefs,
                  manpower sizing, pre-event briefings, and on-ground supervision directly with our
                  Hyderabad team via{' '}
                  <Link
                    href="/request-a-quote"
                    className="font-semibold text-[#06452F] underline underline-offset-2"
                  >
                    Request a Quote
                  </Link>{' '}
                  or <span className="font-semibold text-[#17231E]">+91 86883 21599</span>.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
