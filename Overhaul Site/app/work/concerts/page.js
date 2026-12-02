import Link from 'next/link';
import ProtectedImage from '../../components/ProtectedImage';
import { concerts } from '../../../lib/archiveData';

export const metadata = { 
  title: 'Los Angeles Concert Photographer | Live Music Portfolio | Ben Power',
  description: 'Explore live music and concert photography by Ben Power. Serving musicians, publicists, and management in Los Angeles and San Diego.' 
};

export { concerts };

export default function Concerts() {
  return (
    <div className="container">
      <div className="section-header">
        <div className="breadcrumb">
          <Link href="/work">Work</Link> <span className="breadcrumb-separator">/</span> <span>Concerts</span>
        </div>
        <h1>Concerts</h1>
      </div>
      <div className="sub-gallery-grid">
        {concerts.map((c) => (
          <Link href={`/work/concerts/${c.slug}`} className="sub-gallery-card" key={c.slug}>
            <div className="sub-gallery-card-image">
               <ProtectedImage
                 src={c.cover}
                 alt={`Los Angeles Concert Photography - ${c.name}`}
                 fill
                 sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
                 imgStyle={c.imgStyle}
               />
            </div>
            <div className="sub-gallery-card-info">
              <h3 className="sub-gallery-card-title">{c.name}</h3>
            </div>
          </Link>
        ))}
      </div>

      <div className="gallery-endnote">
        <p>
          Covering intimate underground rooms in Los Angeles and full festival stages across Southern California—working directly with artists, tour managers, and publicists to deliver live sets that hold onto the energy in the room.
        </p>
        <Link href="/services" className="editorial-text-link">
          Tour Packages &amp; Rates →
        </Link>
      </div>
    </div>
  );
}
