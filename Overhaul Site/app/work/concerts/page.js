import Link from 'next/link';
import ProtectedImage from '../../components/ProtectedImage';
import { concerts } from '../../../lib/archiveData';

export const metadata = {
  title: 'Live',
  description:
    'Live concert photography by Ben Power in Los Angeles and San Diego.',
};

export { concerts };

const PORTRAIT_COVER_SLUGS = new Set([
  'glaive',
  'isabel-larosa',
  'malcolm',
  'panchiko',
  'turnover',
  'underscores',
]);

export default function Concerts() {
  return (
    <div className="container gallery-wall">
      <div className="tile-grid-3">
        {concerts.map((c, idx) => {
          const imgStyle =
            c.imgStyle ||
            (PORTRAIT_COVER_SLUGS.has(c.slug) ? { objectPosition: 'center 25%' } : undefined);

          return (
            <Link href={`/work/concerts/${c.slug}`} className="tile-card" key={c.slug}>
              <div className="tile-card-image">
                <ProtectedImage
                  src={c.cover}
                  alt={c.name}
                  fill
                  priority={idx < 6}
                  quality={80}
                  sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                  imgStyle={imgStyle}
                />
              </div>
              <div className="tile-card-overlay">
                <span className="tile-card-title">{c.name}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
