import Link from 'next/link';
import ProtectedImage from '../components/ProtectedImage';

export const metadata = {
  title: 'About',
  description:
    'Ben Power is a Los Angeles and San Diego photographer working across live music, portraiture, street, and automotive photography.',
  alternates: {
    canonical: 'https://www.benpowerphotography.com/about',
  },
  openGraph: {
    title: 'About | Ben Power Photography',
    description:
      'Los Angeles & San Diego photographer specializing in live music, portraits, street, and automotive work.',
    url: 'https://www.benpowerphotography.com/about',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Who is Ben Power Photography?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ben Power is a photographer based in Los Angeles and San Diego, California, specializing in concert, portrait, street, and automotive photography, and Lead Photographer at Not On Stage.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I contact Ben Power Photography?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can reach Ben Power at contact@benpowerphotography.com or on Instagram @benpowerphoto.',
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
      <div className="container editorial-split-page">
        <div className="editorial-split-grid editorial-split-grid--about">
          <div className="editorial-photo-col">
            <div className="editorial-photo-frame editorial-photo-frame--tall">
              <ProtectedImage
                src="/images/misc/about-barn.jpg"
                alt="Ben Power Photography"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="editorial-info-col">
            <div className="editorial-roles-list">
              Los Angeles &amp; San Diego
              <br />
              Concert / Portrait / Street / Automotive
            </div>

            <p className="editorial-bio-short">
              Ben Power is a photographer based between Los Angeles and San Diego,
              working across live music, artist portraiture, street photography,
              and cars.
            </p>

            <p className="editorial-bio-short" style={{ color: 'var(--text-secondary)' }}>
              Lead Photographer at{' '}
              <a
                href="https://notonstage.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                Not On Stage
              </a>
              . Work exhibited in Los Angeles, San Diego, and Ventura.
            </p>

            <div className="editorial-meta-lines">
              <a href="mailto:contact@benpowerphotography.com">
                contact@benpowerphotography.com
              </a>
              <a
                href="https://instagram.com/benpowerphoto"
                target="_blank"
                rel="noopener noreferrer"
              >
                @benpowerphoto
              </a>
            </div>

            <nav className="editorial-inline-nav" aria-label="Archive Categories">
              <Link href="/work/concerts">Live</Link>
              <Link href="/work/portraits">Portrait</Link>
              <Link href="/work/street-photography">Street</Link>
              <Link href="/work/cars">Cars</Link>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
