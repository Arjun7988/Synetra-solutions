import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/data/site';
import { visibleServices, serviceHref } from '@/data/services';
import { industries, industryHref } from '@/data/industries';

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  email: site.email,
  telephone: site.phoneSchema,
  sameAs: [site.linkedin],
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: site.addressCountryCode,
  },
};

export const metadata: Metadata = {
  // 10DLC-ORIGINAL title.default: 'Synetra Solutions | IT Consulting, Cloud, AI & Talent'
  // 10DLC-ORIGINAL description: 'Synetra Solutions is an IT consulting partner for AI, cloud, data, IT project delivery and technology talent.'
  title: { default: 'Synetra Solutions | IT Consulting, Cloud, AI & Data', template: '%s | Synetra Solutions' },
  description: 'Synetra Solutions is an IT consulting partner for AI, cloud, data and IT project delivery.',
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-synetra-navy focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <Header
          serviceLinks={visibleServices.map((s) => ({ t: s.title, h: serviceHref(s) }))}
          industryLinks={industries.map((i) => ({ t: i.title, h: industryHref(i) }))}
        />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
