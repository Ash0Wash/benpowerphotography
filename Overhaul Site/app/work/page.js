import Link from 'next/link';
import ProtectedImage from '../components/ProtectedImage';

export const metadata = {
  title: 'Work',
  description:
    'Live music, portraits, street photography, and automotive work by Ben Power.',
};

const categories = [
  { name: 'Live', slug: 'concerts', cover: '/images/concerts/cover.jpg' },
  { name: 'Portrait', slug: 'portraits', cover: '/images/portraits/cover.jpg' },
  { name: 'Street', slug: 'street-photography', cover: '/images/street-photography/cover.jpg' },
  { name: 'Cars', slug: 'cars', cover: '/images/cars/cover.jpg' },
];

export default function Work() {
  return (
    <div className="container gallery-wall">
      <div className="tile-grid-2">
        {categories.map((cat, idx) => (
          <Link href={`/work/${cat.slug}`} className="tile-card" key={cat.slug}>
            <div className="tile-card-image">
              <ProtectedImage
                src={cat.cover}
                alt={cat.name}
                fill
                priority={idx < 4}
                sizes="(max-width: 560px) 100vw, 50vw"
              />
            </div>
            <div className="tile-card-overlay">
              <span className="tile-card-title">{cat.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
