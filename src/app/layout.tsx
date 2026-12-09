import type { Metadata } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';
import type { ReactNode } from 'react';
import { siteConfig } from '@/config/site';
import { SITE_CONFIG, constructMetadata } from '@/lib/metadata';
import { buildOrganizationSchema, buildWebSiteSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
import { GoogleAnalytics } from '@/components/seo/google-analytics';
import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieConsentBanner } from '@/components/layout/CookieConsentBanner';
import { FloatingWhatsAppButton } from '@/components/layout/FloatingWhatsAppButton';
import { ImageDragGuard } from '@/components/layout/ImageDragGuard';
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
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  ...constructMetadata({
    title: siteConfig.defaultSeoTitle,
    description: siteConfig.defaultSeoDescription,
    path: '/',
  }),
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
            ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
            : {}),
          ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
            ? {
                other: {
                  'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
                },
              }
            : {}),
        },
      }
    : {}),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/brand/icon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/brand/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-[var(--brand-primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsAppButton />
        <CookieConsentBanner />
        <ImageDragGuard />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
