import Link from 'next/link';
import ProtectedImage from '../components/ProtectedImage';

export const metadata = {
  title: 'About Ben Power | Los Angeles & San Diego Photographer',
  description: 'Ben Power is a Los Angeles and San Diego photographer with over 5 years of experience in concert, portrait, and street photography. Lead Photographer at Not On Stage.',
  alternates: {
    canonical: 'https://www.benpowerphotography.com/about',
  },
  openGraph: {
    title: 'About Ben Power | Ben Power Photography',
    description: 'Los Angeles & San Diego photographer specializing in live music, portraiture, and street photography.',
    url: 'https://www.benpowerphotography.com/about',
  },
};

// FAQ schema — feeds AI search & Google's People Also Ask section
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Who is Ben Power Photography?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ben Power is a professional photographer based in Los Angeles and San Diego, California. He specializes in live music concert photography, portrait photography, and street photography, and is the Lead Photographer at Not On Stage (notonstage.com).',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Ben Power Photography located?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ben Power Photography is based in Los Angeles and San Diego, California, USA. Ben shoots throughout California and takes on commissions globally.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does Ben Power Photography specialize in?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ben Power Photography specializes in live music and concert photography, portrait photography, and street photography with extensive experience capturing the energy of live performance.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I contact Ben Power Photography?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can reach Ben Power Photography by email at contact@benpowerphotography.com or via Instagram @benpowerphoto.',
      },
    },
  ],
};

export default function About() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <div className="section-header">
          <h1>About Ben Power</h1>
        </div>

        {/* Primary Top-Aligned Editorial Biography Split */}
        <div className="about-feature">
          <div className="about-media-frame">
            <ProtectedImage
              src="/images/misc/about-barn.jpg"
              alt="Ben Power Photography based in Los Angeles for concerts and portraits"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 42vw"
            />
          </div>

          <div className="about-copy-col">
            <p className="about-bio">
              I&apos;m a Los Angeles and San Diego photographer with over five years of experience shooting live music, artist portraiture, and street photography across Southern California and on the road.
            </p>
            <p className="about-detail">
              I serve as Lead Photographer at{' '}
              <a
                href="https://notonstage.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                Not On Stage
              </a>
              , an independent publication with more than 970 published concert galleries, alongside covering club shows, theater tours, and festivals throughout Los Angeles and San Diego. My work has also been shown in physical art exhibitions across LA, San Diego, and Ventura.
            </p>
            <p className="about-detail">
              Every frame is color-graded and finished by hand from scratch. I never run through batch presets, so galleries match the actual light and mood in the room.
            </p>

            <div className="about-specs-table">
              <div className="about-spec-row">
                <span className="about-spec-label">Base</span>
                <span className="about-spec-val">Los Angeles &amp; San Diego, CA (Worldwide Touring)</span>
              </div>
              <div className="about-spec-row">
                <span className="about-spec-label">Focus</span>
                <span className="about-spec-val">Concerts, Tour Routing, Band Press / EPKs, Portraits</span>
              </div>
              <div className="about-spec-row">
                <span className="about-spec-label">Publication</span>
                <span className="about-spec-val">
                  Lead Photographer —{' '}
                  <a href="https://notonstage.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                    Not On Stage
                  </a>
                </span>
              </div>
              <div className="about-spec-row">
                <span className="about-spec-label">Inquiries</span>
                <span className="about-spec-val">
                  <a href="mailto:contact@benpowerphotography.com" className="contact-link">
                    contact@benpowerphotography.com
                  </a>
                  {' · '}
                  <a href="https://instagram.com/benpowerphoto" target="_blank" rel="noopener noreferrer" className="contact-link">
                    @benpowerphoto
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Photographic Dispatch */}
        <div className="about-secondary-band">
          <div>
            <h2 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2rem)', marginBottom: '0.85rem' }}>Built for pit access, rehearsal rooms, and quick turnarounds</h2>
            <p className="about-detail" style={{ marginBottom: '1.5rem' }}>
              Available for single-date Southern California tour stops, album press campaigns, studio portraits, and multi-city tour retainers with 8:00 AM next-morning select delivery.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-primary">
                Book a Shoot →
              </Link>
              <Link href="/work" className="editorial-text-link">
                Explore Work
              </Link>
            </div>
          </div>
          <div className="about-media-frame about-media-frame--landscape">
            <ProtectedImage
              src="/images/misc/about-streetlight.jpg"
              alt="Ben Power street photography in Los Angeles"
              fill
              sizes="(max-width: 900px) 100vw, 48vw"
            />
          </div>
        </div>
      </div>
    </>
  );
}
