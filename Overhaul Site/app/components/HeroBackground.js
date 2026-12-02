import ProtectedImage from './ProtectedImage';

export default function HeroBackground({ hero }) {
  if (!hero) {
    return <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--bg-primary)' }} />;
  }

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ProtectedImage 
        src={hero.src}
        alt={hero.title ? `${hero.title} — Ben Power Photography` : 'Concert photography by Ben Power'}
        fill
        priority
        quality={90}
        sizes="100vw"
        imgStyle={{ objectPosition: hero.objectPosition }}
      />
    </div>
  );
}
