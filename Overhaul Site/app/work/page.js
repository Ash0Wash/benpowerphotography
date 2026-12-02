import Link from 'next/link';
import ProtectedImage from '../components/ProtectedImage';

export const metadata = {
  title: 'Portfolio | Ben Power Photography | LA & San Diego',
  description: 'Browse the diverse photography portfolio of Ben Power, featuring live concerts, stylized portraits, events, and street photography across Los Angeles and San Diego.',
};

const categories = [
  { name: 'Concerts', slug: 'concerts', cover: '/images/concerts/cover.jpg', count: '20+ Shows' },
  { name: 'Portraits', slug: 'portraits', cover: '/images/portraits/cover.jpg', count: '6 Sessions' },
  { name: 'Street Photography', slug: 'street-photography', cover: '/images/street-photography/cover.jpg', count: '30+ Photos' },
  { name: 'Cars', slug: 'cars', cover: '/images/cars/cover.jpg', count: '20 Photos' },
];

export default function Work() {
  return (
    <div className="container" style={{ paddingBottom: '2rem' }}>
      <div className="section-header">
        <h1>Work</h1>
      </div>
      <div className="category-grid">
        {categories.map((cat, idx) => (
          <Link href={`/work/${cat.slug}`} className="category-card" key={cat.slug}>
            <div className="category-card-image">
              <ProtectedImage src={cat.cover} alt={cat.name} fill priority sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="category-card-overlay"></div>
            <div className="category-card-content">
              <div className="category-card-meta">
                <span className="category-card-index">0{idx + 1}</span>
                <h2 className="category-card-title">{cat.name}</h2>
              </div>
              <div className="category-card-count">{cat.count}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="gallery-endnote">
        <p>
          Whether shooting from the pit at a sold-out theater show or working on location around Southern California, every gallery focuses on movement, natural expression, and atmosphere across live music, portraits, street photography, and automotive work.
        </p>
        <Link href="/contact" className="editorial-text-link">
          Book a Shoot →
        </Link>
      </div>
    </div>
  );
}
