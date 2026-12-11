'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function ProtectedImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  style,
  imgStyle,
  sizes,
  priority,
  loading,
  quality,
  unoptimized,
  onLoad,
}) {
  const imgRef = useRef(null);
  const onLoadRef = useRef(onLoad);

  useEffect(() => {
    onLoadRef.current = onLoad;
  });

  useEffect(() => {
    if (!unoptimized) return;
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      onLoadRef.current?.({ currentTarget: img });
    }
  }, [src, unoptimized]);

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
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          draggable={false}
          loading={loading || (priority ? 'eager' : 'lazy')}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          onLoad={onLoad}
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
            objectFit: 'cover',
            width: '100%',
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
          loading={priority ? undefined : loading}
          quality={quality || 85}
          unoptimized={false}
          draggable={false}
          onLoad={onLoad}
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
          pointerEvents: 'auto',
        }}
      />
    </div>
  );
}
