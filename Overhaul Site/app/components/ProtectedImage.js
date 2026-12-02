'use client';

import Image from 'next/image';

export default function ProtectedImage({ src, alt, fill, width, height, className, style, imgStyle, sizes, priority, quality, unoptimized }) {
  const handleContextMenu = (e) => {
    e.preventDefault();
  };

  return (
    <div 
      className={`protected-image-wrapper ${className || ''}`}
      onContextMenu={handleContextMenu}
      style={{
        position: 'relative',
        backgroundColor: 'var(--bg-card)',
        width: fill ? '100%' : (width || '100%'),
        height: fill ? '100%' : (height ? height : 'auto'),
        ...style,
      }}
    >
      {unoptimized ? (
        <img
          src={src}
          alt={alt}
          draggable={false}
          loading={priority ? "eager" : "lazy"}
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
            objectFit: 'cover',
            width: fill ? '100%' : '100%',
            height: fill ? '100%' : 'auto',
            ...imgStyle,
          }}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill={fill}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          quality={quality || 85}
          unoptimized={false}
          draggable={false}
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
            objectFit: 'cover',
            ...imgStyle,
          }}
        />
      )}
      <div 
        className="protected-overlay" 
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          background: 'transparent',
          pointerEvents: 'auto'
        }}
      />
    </div>
  );
}
