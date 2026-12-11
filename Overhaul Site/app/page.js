import '@fontsource/ibm-plex-mono/latin-400.css';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import HeroBackground from './components/HeroBackground';

const defaultHeroImages = [
  { src: '/images/hero/thumb-tiffany-day.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-isabel-larosa.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-ken-carson.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-bibi-sogang.webp', objectPosition: 'top' },
  { src: '/images/hero/thumb-yena-sogang.webp', objectPosition: 'center 40%' },
  { src: '/images/hero/thumb-maggie-lindemann.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-hopetala.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-slowtide-bbb.webp', objectPosition: 'center' },
  { src: '/images/hero/hero-glaive-1.webp', objectPosition: 'center' },
  { src: '/images/hero/hero-ken-carson-2.webp', objectPosition: 'center 35%' },
  { src: '/images/hero/hero-ken-carson-3.webp', objectPosition: 'center 40%' },
  { src: '/images/hero/press-isabel-larosa-12.webp', objectPosition: 'center' },
  { src: '/images/hero/press-tiffany-day-13.webp', objectPosition: 'center' },
  { src: '/images/hero/hero-thee-sacred-souls.webp', objectPosition: 'center 40%' },
  { src: '/images/hero/hero-rks.webp', objectPosition: 'center' },
  { src: '/images/hero/press-yena-13.webp', objectPosition: 'center 40%' },
  { src: '/images/hero/thumb-kendi.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-slowtide.webp', objectPosition: 'center' },
  { src: '/images/hero/thumb-kawai-cover.webp', objectPosition: 'center' },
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

function resolveFastHeroSlides(items) {
  const fastDir = path.join(process.cwd(), 'public', 'images', 'hero-fast');
  let fastFiles = new Set();
  try {
    if (fs.existsSync(fastDir)) {
      fastFiles = new Set(fs.readdirSync(fastDir));
    }
  } catch {
    // Fall back to original src paths
  }

  return items.map((item) => {
    if (!item?.src?.startsWith('/images/hero/')) return item;
    const base = path.basename(item.src);
    if (fastFiles.has(base)) {
      return { ...item, resolvedSrc: `/images/hero-fast/${base}` };
    }
    return item;
  });
}

function buildShuffledSlides(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

export const dynamic = 'force-dynamic';

export default function Home() {
  const heroImages = resolveFastHeroSlides(getActiveHeroImages());
  const slides = buildShuffledSlides(heroImages);
  const firstHeroSrc = slides[0]?.resolvedSrc || slides[0]?.src;
  const isFirstVideo =
    slides[0]?.type === 'video' || /\.(mp4|webm|mov)$/i.test(firstHeroSrc || '');

  return (
    <>
      {firstHeroSrc && !isFirstVideo && (
        <link rel="preload" as="image" href={firstHeroSrc} fetchPriority="high" />
      )}
      <section className="splash-hero">
        <div className="splash-bg">
          <HeroBackground slides={slides} />
        </div>
        <div className="splash-scrim" aria-hidden="true" />
        <div className="container splash-stack">
          <div className="splash-identity">
            <h1 className="splash-title">Ben Power</h1>
            <p className="splash-subtitle">Los Angeles &amp; San Diego — Live, Portrait, Street</p>
          </div>
          <Link href="/work/concerts" className="splash-enter">
            <span>take a peek</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
