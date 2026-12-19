import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const siteUrl = 'https://www.adxverse.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ADXverse | Technology, Creativity & Engineering',
    template: '%s | ADXverse',
  },
  description:
    'ADXverse brings technology, creativity and engineering together through five connected business divisions: ADX AI, ADX Growth, ADX Digital, ADX Nexus and ADX Studios.',
  applicationName: 'ADXverse',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'ADXverse',
    title: 'ADXverse | Technology, Creativity & Engineering',
    description: 'Five connected divisions. One ecosystem of ideas and execution.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#101213',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://www.adxverse.com/#organization',
    name: 'ADXverse',
    url: 'https://www.adxverse.com/',
    description: 'A technology, creativity and engineering group operating through five business divisions.',
    areaServed: [{ '@type': 'City', name: 'Kolkata' }, { '@type': 'Country', name: 'India' }],
    subOrganization: [
      ['ADX AI', '/businesses/adx-ai'],
      ['ADX Growth', '/businesses/adx-growth'],
      ['ADX Digital', '/businesses/adx-digital'],
      ['ADX Nexus', '/businesses/adx-nexus'],
      ['ADX Studios', '/businesses/adx-studios'],
    ].map(([name, path]) => ({ '@type': 'Organization', name, url: siteUrl + path })),
  };
  return (
    <html lang="en-IN">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
