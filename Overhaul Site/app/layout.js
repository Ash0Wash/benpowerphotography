import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/dm-sans/latin-700-italic.css';
import '@fontsource/dm-sans/latin-800.css';
import '@fontsource/syne/latin-700.css';
import '@fontsource/syne/latin-800.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './globals.css';
import { Toaster } from 'sonner';
import SiteShell from './components/SiteShell';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';

export const metadata = {
  metadataBase: new URL('https://www.benpowerphotography.com'),
  verification: {
    google: 'iI9nnAsPxu0UWCB1hjqNqbM5ybPH5qX5zeWDnzXQJCk',
    other: {
      'p:domain_verify': 'dde1df7cef82e278c74bd4829a919d03',
    },
  },
  title: {
    default: 'Ben Power Photography | Los Angeles & San Diego Concert & Music Portrait Photographer',
    template: '%s | Ben Power Photography',
  },
  description:
    'Concert photography, portraits, and street work in Los Angeles and San Diego by Ben Power. Lead Photographer at Not On Stage.',
  keywords: [
    'Ben Power Photography',
    'Los Angeles concert photographer',
    'San Diego live music photographer',
    'tour photographer Southern California',
    'band press photographer LA',
    'Not On Stage photographer',
    'portrait photographer Los Angeles',
  ],
  authors: [{ name: 'Ben Power', url: 'https://www.benpowerphotography.com' }],
  creator: 'Ben Power',
  publisher: 'Ben Power Photography',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: 'https://www.benpowerphotography.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.benpowerphotography.com',
    siteName: 'Ben Power Photography',
    title: 'Ben Power Photography | Los Angeles & San Diego Concert & Portrait Photographer',
    description:
      'Concert photography, portraits, and street work in Los Angeles and San Diego by Ben Power. Lead Photographer at Not On Stage.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ben Power Photography - Los Angeles & San Diego Concert and Portrait Photographer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ben Power Photography',
    description:
      'Concert photography, portraits, and street work in Los Angeles and San Diego by Ben Power.',
    images: ['/og-image.jpg'],
    creator: '@benpowerphoto',
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.benpowerphotography.com/#person',
  name: 'Ben Power',
  jobTitle: 'Lead Photographer',
  url: 'https://www.benpowerphotography.com',
  email: 'contact@benpowerphotography.com',
  sameAs: [
    'https://www.instagram.com/benpowerphoto',
    'https://notonstage.com',
    'https://notonstage.com/coverage',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Not On Stage',
    url: 'https://notonstage.com',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Los Angeles',
    addressRegion: 'CA',
    addressCountry: 'US',
  },
  description:
    'Ben Power is a Los Angeles and San Diego concert, portrait, and street photographer, and Lead Photographer at Not On Stage.',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Ben Power Photography',
  url: 'https://www.benpowerphotography.com',
  author: {
    '@id': 'https://www.benpowerphotography.com/#person',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        <SpeedInsights />
        <Analytics />
        <Toaster
          position="bottom-left"
          toastOptions={{
            style: {
              background: '#0a0a0a',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              borderRadius: '0px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.84rem',
            },
          }}
        />
      </body>
    </html>
  );
}
