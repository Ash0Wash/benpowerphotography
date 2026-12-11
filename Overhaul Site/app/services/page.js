import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import Link from 'next/link';

export const metadata = {
  title: 'Rates',
  description:
    'Concert tour coverage, band press portraits, and session rates in Los Angeles and San Diego.',
  alternates: {
    canonical: 'https://www.benpowerphotography.com/services',
  },
  openGraph: {
    title: 'Rates | Ben Power Photography',
    description: 'Tour coverage, band press shoots, and portraits in Los Angeles & San Diego.',
    url: 'https://www.benpowerphotography.com/services',
  },
};

const packages = [
  {
    id: 'tour-stop',
    name: 'Tour Stop',
    price: '$650 – $900 / date',
    items: [
      '10 edited selects delivered next morning',
      '35+ high-res photos within 48 hours',
      'Commercial promotional usage rights',
    ],
    ctaLink: '/contact?service=tour-stop',
  },
  {
    id: 'press-epk',
    name: 'Band Press & EPK',
    price: '$750 – $1,200 / session',
    items: [
      '2–3 hour shoot in LA or San Diego',
      '20–30 retouched selects for print & streaming',
      'Promotional usage rights',
    ],
    ctaLink: '/contact?service=press-epk',
  },
  {
    id: 'portrait',
    name: 'Portrait Session',
    price: '$450 – $650 / session',
    items: [
      '60–90 minute location shoot',
      '12–18 hand-edited high-res selects',
      '3–5 day delivery',
    ],
    ctaLink: '/contact?service=portrait',
  },
  {
    id: 'festival-retainer',
    name: 'Festival & Tour Retainer',
    price: 'Custom Quote',
    items: [
      'Multi-day or multi-city coverage',
      'Daily express selects on the road',
      'Bundled rates for 3+ dates',
    ],
    ctaLink: '/contact?service=festival-retainer',
  },
];

export default function ServicesPage() {
  return (
    <div className="container rates-page">
      <div className="rates-header">
        <h1 className="rates-title">Rates</h1>
        <p className="rates-sub">Los Angeles &amp; San Diego — Worldwide</p>
      </div>

      <div className="rates-list">
        {packages.map((pkg) => (
          <div key={pkg.id} className="rate-row">
            <div>
              <h2 className="rate-name">{pkg.name}</h2>
              <div className="rate-price">{pkg.price}</div>
              <Link href={pkg.ctaLink} className="rate-action">
                Inquire
              </Link>
            </div>

            <ul className="rate-items">
              {pkg.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
