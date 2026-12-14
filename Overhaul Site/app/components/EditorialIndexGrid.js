import Link from 'next/link';
import ProtectedImage from './ProtectedImage';

/**
 * Monochrome editorial gallery index with lower-edge hover caption overlays.
 */
export default function EditorialIndexGrid({
  title,
  items,
  columns = 3,
  alwaysShowLabels = false,
}) {
  const imageSizes =
    columns === 2
      ? '(max-width: 640px) 100vw, 50vw'
      : '(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw';

  return (
    <div className="container editorial-index-page">
      <div className="editorial-index-header">
        <h1 className="editorial-index-title">{title}</h1>
      </div>

      <div className={`editorial-index-grid${columns === 2 ? ' editorial-index-grid--2' : ''}`}>
        {items.map((item, idx) => (
          <Link
            href={item.href}
            className={`editorial-index-card${alwaysShowLabels ? ' editorial-index-card--labeled' : ''}`}
            key={item.href}
          >
            <div className="editorial-index-media">
              <ProtectedImage
                src={item.cover}
                alt={item.alt || item.title}
                fill
                priority={idx < 6}
                unoptimized={/\.(webp|avif)$/i.test(item.cover)}
                quality={80}
                sizes={imageSizes}
                imgStyle={item.imgStyle}
              />
            </div>
            <div className="editorial-index-overlay">
              <div className="editorial-index-meta">
                <span className="editorial-index-name">{item.title}</span>
                <span className="editorial-index-right">
                  {item.meta && <span className="editorial-index-venue">{item.meta}</span>}
                  <span className="editorial-index-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
