import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import { ArrowRight } from 'lucide-react';
import ProtectedImage from './components/ProtectedImage';
import HeroBackground from './components/HeroBackground';

const clientRoster = [
  'Cage the Elephant',
  'Wet Leg',
  'Ken Carson',
  'Isabel LaRosa',
  'Bladee',
  'Thee Sacred Souls',
  'Rainbow Kitten Surprise',
  'X Ambassadors',
  'Maggie Lindemann',
  'Hinds',
  'Panchiko',
  'Turnover',
  'Underscores',
  'Snow Strippers',
  'glaive',
  'Tiffany Day',
  'Malcolm Todd',
];

const defaultHeroImages = [
  // High-Resolution Master Concert Performances (SSD Camera Masters & 2000px+ Native Sources)
  { src: '/images/hero/thumb-tiffany-day.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-isabel-larosa.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-ken-carson.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-bibi-sogang.webp', objectPosition: 'top' },
  { src: '/images/hero/thumb-yena-sogang.webp', objectPosition: 'center 40%' },
  { src: '/images/hero/thumb-maggie-lindemann.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-hopetala.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-slowtide-bbb.webp', objectPosition: 'center' },
  { src: '/images/hero/hero-glaive-1.webp', objectPosition: 'center' },
  { src: '/images/hero/hero-ken-carson-1.webp', objectPosition: 'center 35%' },
  { src: '/images/hero/hero-ken-carson-2.webp', objectPosition: 'center 35%' },
  { src: '/images/hero/hero-ken-carson-3.webp', objectPosition: 'center 40%' },
  { src: '/images/hero/press-isabel-larosa-12.webp', objectPosition: 'center' },
  { src: '/images/hero/press-tiffany-day-13.webp', objectPosition: 'center' },
  { src: '/images/hero/hero-thee-sacred-souls.webp', objectPosition: 'center 40%' },
  { src: '/images/hero/hero-rks.webp', objectPosition: 'center' },
  { src: '/images/hero/hero-yena.webp', objectPosition: 'center 40%' },
  { src: '/images/hero/press-yena-13.webp', objectPosition: 'center 40%' },

  // Portrait Gallery High-Res (Excluding Prom and Animals)
  { src: '/images/hero/thumb-kendi.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-slowtide.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-brooke.webp', objectPosition: 'center' },

  // All Portraits of Kawai (High-Res Studio Sessions with Standard Center Framing)
  { src: '/images/hero/thumb-kawai-cover.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-kawai-01.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-kawai-13.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-kawai-19.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-kawai-21.webp', objectPosition: 'center' },
];

function getActiveHeroImages() {
  try {
    const configPath = path.join(process.cwd(), 'data', 'hero-config.json');
    if (fs.existsSync(configPath)) {
      const data = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      const enabled = data.filter((item) => item.enabled);
      if (enabled.length > 0) return enabled;
    }
  } catch (e) {
    console.error('Error reading hero-config.json:', e);
  }
  return defaultHeroImages;
}

export const dynamic = 'force-dynamic';

export default function Home() {
  const heroImages = getActiveHeroImages();
  // eslint-disable-next-line react-hooks/purity
  const randomIndex = Math.floor(Math.random() * heroImages.length);
  const randomHero = heroImages[randomIndex];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <HeroBackground hero={randomHero} />
        </div>
        <div className="container hero-inner">
          <div className="hero-content">
            <h1 className="hero-title">Ben Power</h1>
            <p className="hero-location">Los Angeles &amp; San Diego — Worldwide</p>
            <p className="hero-description">
              Live music concert photography, tour visual packages, and band press portraits across Southern California. Every frame hand-edited from the pit to backstage.
            </p>
            <div className="hero-actions">
              <Link href="/work" className="btn-primary">
                See Work
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href="/services" className="editorial-text-link">
                Tour &amp; Pricing →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Credibility Bar */}
      <section className="editorial-credits-bar">
        <div className="container">
          <div className="editorial-credits-inner">
            <div className="credits-publication">
              <span className="credits-role">Lead Photographer</span>
              <a
                href="https://notonstage.com"
                target="_blank"
                rel="noopener noreferrer"
                className="credits-pub-link"
              >
                Not On Stage ↗
              </a>
              <span className="credits-detail">970+ published concert galleries</span>
            </div>

            <div className="credits-divider" aria-hidden="true"></div>

            <div className="credits-roster">
              <span className="credits-label">Selected Live Coverage</span>
              <p className="credits-artists">
                {clientRoster.join(' · ')}
              </p>
            </div>

            <a
              href="https://notonstage.com/coverage"
              target="_blank"
              rel="noopener noreferrer"
              className="credits-archive-link"
            >
              Not On Stage Archive ↗
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Categories & Tour Ledger */}
      <section className="container section-block">
        <div className="section-header-row">
          <h2 style={{ margin: 0 }}>Selected Galleries</h2>
          <Link href="/work" className="editorial-text-link">
            All Work →
          </Link>
        </div>

        <div className="category-grid">
          <Link href="/work/concerts" className="category-card category-card--wide">
            <div className="category-card-image">
               <ProtectedImage src="/images/concerts/cover.jpg" alt="Live concert photography by Ben Power" fill priority sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="category-card-overlay"></div>
            <div className="category-card-content">
              <div className="category-card-meta">
                <span className="category-card-index">01</span>
                <h3 className="category-card-title">Live Music</h3>
              </div>
              <div className="category-card-count">25+ Featured Shows</div>
            </div>
          </Link>
          
          <Link href="/work/portraits" className="category-card category-card--wide">
            <div className="category-card-image">
               <ProtectedImage src="/images/portraits/cover.jpg" alt="Artist portraits and EPK sessions by Ben Power" fill priority sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="category-card-overlay"></div>
            <div className="category-card-content">
              <div className="category-card-meta">
                <span className="category-card-index">02</span>
                <h3 className="category-card-title">Portraits &amp; EPK</h3>
              </div>
              <div className="category-card-count">Artist Sessions</div>
            </div>
          </Link>
        </div>

        {/* Architectural Tour Routing Ledger */}
        <div className="tour-ledger">
          <div className="tour-ledger-left">
            <h3>Next-Morning Selects</h3>
            <p>
              Tour recaps move fast. Get 10 custom color-graded hero selects in your management inbox the morning after the show for immediate recap posts, followed by the full high-resolution gallery within 48 hours. Commercial promotional buyout rights included.
            </p>
          </div>
          <div className="tour-ledger-right">
            <div className="tour-ledger-specs">
              
              <div className="tour-spec-item">
                <span className="tour-spec-val">48 Hrs</span>
                <span className="tour-spec-key">Full Archive</span>
              </div>
              <div className="tour-spec-item">
                <span className="tour-spec-val">$650–$900</span>
                <span className="tour-spec-key">Per Tour Date</span>
              </div>
            </div>
            <div className="tour-ledger-actions">
              <Link href="/services" className="btn-primary">
                View Tour Packages
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href="/contact" className="editorial-text-link">
                Check Date Availability
              </Link>
            </div>
          </div>
        </div>

        {/* Understated Studio Dispatch */}
        <div className="studio-dispatch">
          <p className="studio-dispatch-copy">
            Based between Los Angeles and San Diego, covering live concerts, tour stops, and creative band press portraiture across Southern California venues and festivals. Available worldwide for multi-city tour routing.
          </p>
          <p>
            Direct inquiries:{' '}
            <a href="mailto:contact@benpowerphotography.com" className="contact-link">
              contact@benpowerphotography.com
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
