'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import ProtectedImage from '../components/ProtectedImage';
import Lightbox from '../components/Lightbox';

export default function PressClient({ initialImages }) {
  const [images, setImages] = useState(initialImages);
  const [dragMode, setDragMode] = useState('row');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleDelete = async (imagePath) => {
    if (window.confirm('Are you sure you want to remove this image from the press page? It will not be deleted from disk.')) {
      try {
        const response = await fetch('/api/delete-image', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ imagePath }),
        });

        const data = await response.json();

        if (data.success) {
          setImages(images.filter((img) => img.src !== imagePath));
          toast.success('Removed image from press view');
        } else {
          toast.error('Failed to remove image: ' + data.error);
        }
      } catch (err) {
        toast.error('Error removing image: ' + err.message);
      }
    }
  };

  const handleImageClick = (imgSrc) => {
    if (process.env.NODE_ENV === 'development') {
      handleDelete(imgSrc);
    } else {
      const index = images.findIndex((img) => img.src === imgSrc);
      if (index !== -1) {
        setLightboxIndex(index);
        setLightboxOpen(true);
      }
    }
  };

  const COLUMNS_PER_ROW = 4;
  const rows = [];
  images.forEach((img) => {
    const span = img.width > img.height ? 2 : 1;
    let placed = false;
    for (let i = 0; i < rows.length; i++) {
      if (rows[i].capacity >= span) {
        rows[i].items.push(img);
        rows[i].capacity -= span;
        placed = true;
        break;
      }
    }
    if (!placed) {
      rows.push({
        id: img.src,
        items: [img],
        capacity: COLUMNS_PER_ROW - span,
      });
    }
  });

  const handleDrop = async (e, targetType, targetValue) => {
    e.preventDefault();
    e.stopPropagation();
    if (process.env.NODE_ENV !== 'development') return;

    const data = e.dataTransfer.getData('text/plain');
    if (!data) return;

    const [sourceType, sourceValue] = data.split(':');

    if (sourceType !== targetType) return;
    if (sourceValue === targetValue.toString()) return;

    let newImages = [...images];

    if (sourceType === 'row') {
      const sourceRowIndex = parseInt(sourceValue, 10);
      const targetRowIndex = parseInt(targetValue, 10);

      const newRows = [...rows];
      const [draggedRow] = newRows.splice(sourceRowIndex, 1);
      newRows.splice(targetRowIndex, 0, draggedRow);

      newImages = newRows.flatMap((row) => row.items);
    } else if (sourceType === 'img') {
      const sourceIndex = images.findIndex((img) => img.src === sourceValue);
      const targetIndex = images.findIndex((img) => img.src === targetValue);
      if (sourceIndex === -1 || targetIndex === -1) return;

      const [draggedItem] = newImages.splice(sourceIndex, 1);
      newImages.splice(targetIndex, 0, draggedItem);
    }

    setImages(newImages);

    try {
      await fetch('/api/reorder-images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageOrder: newImages.map((img) => img.src) }),
      });
    } catch (err) {
      console.error('Error saving order', err);
    }
  };

  return (
    <div className="container gallery-wall">
      {process.env.NODE_ENV === 'development' && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingBlock: '0.5rem 1rem',
          }}
        >
          <span style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Dev: drag to reorder, click to hide
          </span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button
              type="button"
              onClick={() => setDragMode('individual')}
              style={{
                padding: '6px 12px',
                background: dragMode === 'individual' ? '#ffffff' : '#000000',
                color: dragMode === 'individual' ? '#000000' : '#ffffff',
                border: '1px solid rgba(255,255,255,0.25)',
                fontSize: '0.72rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              Individual
            </button>
            <button
              type="button"
              onClick={() => setDragMode('row')}
              style={{
                padding: '6px 12px',
                background: dragMode === 'row' ? '#ffffff' : '#000000',
                color: dragMode === 'row' ? '#000000' : '#ffffff',
                border: '1px solid rgba(255,255,255,0.25)',
                fontSize: '0.72rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              Row
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .press-row-container {
          display: flex;
          align-items: stretch;
          margin-bottom: 4px;
          gap: 4px;
        }
        .press-drag-handle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          cursor: grab;
          background: rgba(255, 255, 255, 0.04);
          color: rgba(255, 255, 255, 0.3);
        }
        .press-drag-handle:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
        }
        .press-drag-handle:active {
          cursor: grabbing;
        }
        .press-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 4px;
          grid-auto-flow: dense;
          flex-grow: 1;
        }
        .press-item-vertical {
          grid-column: span 1;
        }
        .press-item-horizontal {
          grid-column: span 2;
        }
        @media (max-width: 1024px) {
          .press-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .press-grid {
            grid-template-columns: repeat(1, 1fr);
          }
          .press-item-horizontal {
            grid-column: span 1;
          }
          .press-drag-handle {
            display: none;
          }
        }
      `}</style>

      <div>
        {rows.map((row, rowIndex) => (
          <div
            key={row.id}
            className="press-row-container"
            onDragOver={(e) => {
              if (dragMode === 'row') e.preventDefault();
            }}
            onDrop={(e) => {
              if (dragMode === 'row') handleDrop(e, 'row', rowIndex);
            }}
          >
            {process.env.NODE_ENV === 'development' && dragMode === 'row' && (
              <div
                className="press-drag-handle"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', `row:${rowIndex}`);
                }}
                title="Drag to reorder row"
              >
                ⋮⋮
              </div>
            )}

            <div className="press-grid">
              {row.items.map((img) => {
                const isHorizontal = img.width > img.height;
                const aspectRatio = img.width && img.height ? `${img.width} / ${img.height}` : 'auto';
                const isLightboxActive =
                  lightboxOpen && images[lightboxIndex]?.src === img.src;

                return (
                  <div
                    key={img.src}
                    data-lightbox-src={img.src}
                    className={`${isHorizontal ? 'press-item-horizontal' : 'press-item-vertical'}${isLightboxActive ? ' press-item--lightbox-active' : ''}`}
                    onClick={() => handleImageClick(img.src)}
                    draggable={process.env.NODE_ENV === 'development' && dragMode === 'individual'}
                    onDragStart={(e) => {
                      if (process.env.NODE_ENV === 'development' && dragMode === 'individual') {
                        e.dataTransfer.setData('text/plain', `img:${img.src}`);
                      }
                    }}
                    onDragOver={(e) => {
                      if (dragMode === 'individual') {
                        e.preventDefault();
                        e.stopPropagation();
                      }
                    }}
                    onDrop={(e) => {
                      if (dragMode === 'individual') handleDrop(e, 'img', img.src);
                    }}
                    style={{
                      position: 'relative',
                      aspectRatio,
                      cursor: process.env.NODE_ENV === 'development' ? (dragMode === 'individual' ? 'grab' : 'pointer') : 'pointer',
                      overflow: 'hidden',
                      backgroundColor: isLightboxActive ? 'transparent' : 'var(--bg-card)',
                      width: '100%',
                      height: '100%',
                    }}
                    title={process.env.NODE_ENV === 'development' ? (dragMode === 'individual' ? 'Drag to reorder, click to remove' : 'Click to remove from grid') : ''}
                  >
                    <ProtectedImage
                      src={img.src}
                      alt="Press Image"
                      fill
                      priority={rowIndex < 2}
                      quality={80}
                      sizes={isHorizontal ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 100vw, 25vw'}
                      imgStyle={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {images.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          No images found.
        </div>
      )}

      <Lightbox
        images={images.map((img) => ({ src: img.src, alt: 'Press Image' }))}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
      />
    </div>
  );
}
