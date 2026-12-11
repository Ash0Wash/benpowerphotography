import Link from 'next/link';
import ProtectedImage from '../../components/ProtectedImage';
import { portraits } from '../../../lib/archiveData';

export const metadata = {
  title: 'Portraits',
  description:
    'Portrait and editorial photography by Ben Power in Los Angeles and San Diego.',
};

export { portraits };

const UPPER_FRAMED_SLUGS = new Set(['kawai', 'animals']);

export default function Portraits() {
  return (
    <div className="container gallery-wall">
      <div className="tile-grid-3">
        {portraits.map((p, idx) => {
          const imgStyle =
            p.imgStyle ||
            (UPPER_FRAMED_SLUGS.has(p.slug) ? { objectPosition: 'center 22%' } : undefined);

          return (
            <Link href={`/work/portraits/${p.slug}`} className="tile-card tile-card--portrait" key={p.slug}>
              <div className="tile-card-image">
                <ProtectedImage
                  src={p.cover}
                  alt={p.name}
                  fill
                  priority={idx < 6}
                  quality={80}
                  sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                  imgStyle={imgStyle}
                />
              </div>
              <div className="tile-card-overlay">
                <span className="tile-card-title">{p.name}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
