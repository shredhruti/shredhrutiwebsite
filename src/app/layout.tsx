import type { Metadata } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';
import type { ReactNode } from 'react';
import { siteConfig } from '@/config/site';
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  serializeJsonLd,
} from '@/lib/metadata';
import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieConsentBanner } from '@/components/layout/CookieConsentBanner';
import { FloatingWhatsAppButton } from '@/components/layout/FloatingWhatsAppButton';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.defaultSeoTitle,
    template: '%s',
  },
  description: siteConfig.defaultSeoDescription,
  keywords: [...siteConfig.defaultKeywords],
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.brandName,
    title: siteConfig.defaultSeoTitle,
    description: siteConfig.defaultSeoDescription,
    url: siteConfig.siteUrl,
    images: [
      {
        url: '/images/hero/brand-promotions.webp',
        width: 1200,
        height: 630,
        alt: siteConfig.brandName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.defaultSeoTitle,
    description: siteConfig.defaultSeoDescription,
    images: ['/images/hero/brand-promotions.webp'],
  },
  icons: {
    icon: '/brand/favicon.ico',
    shortcut: '/brand/favicon.ico',
  },
  robots: siteConfig.isPreviewDeployment
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const orgJsonLd = buildOrganizationJsonLd();
  const webSiteJsonLd = buildWebSiteJsonLd();

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-[var(--brand-primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(webSiteJsonLd) }}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsAppButton />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
