import Link from 'next/link';
import ProtectedImage from '../../components/ProtectedImage';
import { portraits } from '../../../lib/archiveData';

export const metadata = { 
  title: 'LA & San Diego Portrait & Event Photographer | Ben Power',
  description: 'Creative and stylized portrait photography sessions and event coverage in Los Angeles and San Diego by Ben Power.'
};

export { portraits };

export default function Portraits() {
  return (
    <div className="container">
      <div className="section-header">
        <div className="breadcrumb">
          <Link href="/work">Work</Link> <span className="breadcrumb-separator">/</span> <span>Portraits</span>
        </div>
        <h1>Portraits & Events</h1>
      </div>
      <div className="sub-gallery-grid">
        {portraits.map((p) => (
          <Link href={`/work/portraits/${p.slug}`} className="sub-gallery-card" key={p.slug}>
            <div className="sub-gallery-card-image">
               <ProtectedImage
                 src={p.cover}
                 alt={`LA Portrait Photographer - ${p.name}`}
                 fill
                 sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
               />
            </div>
            <div className="sub-gallery-card-info">
              <h3 className="sub-gallery-card-title">{p.name}</h3>
            </div>
          </Link>
        ))}
      </div>

      <div className="gallery-endnote">
        <p>
          Artist press shoots, stylized portraits, and event documentation across Los Angeles and San Diego—kept relaxed on location or in the studio so each session feels specific to the person in front of the camera.
        </p>
        <Link href="/contact?service=press-epk" className="editorial-text-link">
          Book a Portrait Session →
        </Link>
      </div>
    </div>
  );
}
