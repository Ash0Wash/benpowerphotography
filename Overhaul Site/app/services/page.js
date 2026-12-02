import Link from 'next/link';

export const metadata = {
  title: 'Services & Tour Rates | Ben Power Photography',
  description: 'Concert tour photo packages, band press & EPK sessions, creative portraits, and festival retainers in Los Angeles & San Diego. 8:00 AM next-morning hero delivery.',
  alternates: {
    canonical: 'https://www.benpowerphotography.com/services',
  },
  openGraph: {
    title: 'Services & Tour Rates | Ben Power Photography',
    description: 'Tour stop photography with 8:00 AM delivery, band press shoots, and creative portraits in Los Angeles & San Diego.',
    url: 'https://www.benpowerphotography.com/services',
  },
};

const packages = [
  {
    id: 'tour-stop',
    name: 'Tour Stop Photo Pack',
    price: '$650 – $900',
    unit: 'per date',
    lead: 'Built for touring artists, tour managers, and publicists who need social recap assets immediately without waiting weeks for a gallery.',
    items: [
      '10 edited hero selects delivered next morning for recap reels and stories',
      '35+ full high-resolution performance and crowd photos within 48 hours',
      'Full commercial promotional buyout rights (socials, tour recap ads, merch promos, PR)',
    ],
    cta: 'Book a Tour Stop',
    ctaLink: '/contact?service=tour-stop',
  },
  {
    id: 'press-epk',
    name: 'Band Press & EPK Portraits',
    price: '$750 – $1,200',
    unit: 'per session',
    lead: 'On-location or studio creative shoot in Los Angeles or San Diego for album rollouts, Spotify Canvas, and press releases.',
    items: [
      'Pre-shoot moodboard collaboration, concept planning, and lighting direction',
      '2–3 hour session on-location or in-studio across LA / San Diego',
      '20–30 finished, magazine-quality retouched selects formatted for print and digital',
      'Full promotional usage rights for publicity campaigns and streaming profiles',
    ],
    cta: 'Book a Press Shoot',
    ctaLink: '/contact?service=press-epk',
  },
  {
    id: 'portrait',
    name: 'Creative Portrait Session',
    price: '$450 – $650',
    unit: 'per session',
    lead: 'Editorial portraits, fashion styling, and stylized headshots for solo artists, creators, and models.',
    items: [
      '60–90 minute targeted location shoot in Southern California',
      '12–18 color-graded, hand-edited high-res deliverables',
      'Wardrobe and location guidance included',
      '3–5 day delivery with private proofing gallery',
    ],
    cta: 'Book a Session',
    ctaLink: '/contact?service=portrait',
  },
  {
    id: 'festival-retainer',
    name: 'Festival & Multi-City Tour Retainers',
    price: 'Custom Quote',
    unit: 'multi-date / routing',
    lead: 'Embedded visual coverage traveling with the artist across multi-day festivals or regional tour runs.',
    items: [
      'Full documentation of soundcheck, green room, pit, stage, and crowd energy',
      'Daily express turnarounds for real-time tour recap rollouts while on the road',
      'Priority scheduling and dedicated turnaround for every date on routing',
      'Custom bundled rates for 3+ dates with clear travel terms',
    ],
    cta: 'Inquire for Custom Quote',
    ctaLink: '/contact?service=festival-retainer',
  },
];

export default function ServicesPage() {
  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      {/* Header */}
      <div className="section-header" style={{ paddingBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.85rem' }}>Tour &amp; Editorial Services</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '620px', fontSize: '1.02rem', lineHeight: '1.7' }}>
          Visual coverage built for the turnaround speed of modern live music. Every image is hand-edited from scratch with zero batch presets or automated shortcuts.
        </p>
      </div>

      {/* Editorial Rate Sheet */}
      <div className="rate-cards-list">
        {packages.map((pkg, index) => (
          <div key={pkg.id} className="rate-card-row">
            <div className="rate-card-left">
              <span className="rate-index">0{index + 1}</span>
              <h2 className="rate-card-title">{pkg.name}</h2>
              <div className="rate-card-price">
                <span>{pkg.price}</span>
                <span className="rate-card-unit">/ {pkg.unit}</span>
              </div>
              <p className="rate-card-lead">{pkg.lead}</p>
              <div style={{ marginTop: '1.5rem' }}>
                <Link href={pkg.ctaLink} className="editorial-text-link">
                  {pkg.cta} →
                </Link>
              </div>
            </div>

            <div className="rate-card-right">
              <ul className="rate-deliverables-list">
                {pkg.items.map((item, idx) => (
                  <li key={idx}>
                    <span className="rate-dot" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Asymmetric Editorial Split: Not On Stage */}
      <div className="editorial-split-band">
        <div>
          <h3 style={{ fontSize: 'clamp(1.4rem, 2.3vw, 1.85rem)', marginBottom: '0.5rem' }}>The Not On Stage Connection</h3>
          <div className="editorial-split-facts">
            <div className="editorial-split-fact">
              <span>Outlet</span>
              <strong>notonstage.com</strong>
            </div>
            <div className="editorial-split-fact">
              <span>Published Archive</span>
              <strong>970+ Concert Galleries</strong>
            </div>
            <div className="editorial-split-fact">
              <span>Touring Press Network</span>
              <strong>UMG 1824 &amp; Major PR Firms</strong>
            </div>
          </div>
        </div>

        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.75', marginBottom: '1rem' }}>
            I serve as Lead Photographer for{' '}
            <a href="https://notonstage.com" target="_blank" rel="noopener noreferrer" className="contact-link">
              Not On Stage
            </a>
            , an independent live music publication with over 970 published concert galleries and direct editorial relationships with Universal Music Group&apos;s 1824 and major touring publicists.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.75' }}>
            When you book a tour stop or retainer, your show can also be featured with live review coverage directly on Not On Stage, pairing commercial tour assets with independent editorial press.
          </p>
        </div>
      </div>

      {/* Direct Booking Dispatch */}
      <div className="services-dispatch-cta">
        <div>
          <h2 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)', marginBottom: '0.45rem' }}>Have upcoming tour dates or an album rollout?</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', lineHeight: '1.6' }}>
            Send your city, venue, and target dates. I usually reply within a few hours to confirm routing and photo pit credentials.
          </p>
        </div>
        <Link href="/contact" className="btn-primary">
          Check Date Availability →
        </Link>
      </div>
    </div>
  );
}
