'use client';

import { useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ProtectedImage from './ProtectedImage';

export default function Lightbox({ images, currentIndex, isOpen, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onPrev, onNext]);

  const currentImage = images?.[currentIndex];
  if (!currentImage) return null;

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="lightbox-overlay open" />
        <Dialog.Content className="lightbox-content" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">
            {currentImage.alt || `Photograph ${currentIndex + 1} of ${images.length}`}
          </Dialog.Title>

          <Dialog.Close asChild>
            <button type="button" className="lightbox-close" aria-label="Close lightbox">
              <X size={20} strokeWidth={1.6} />
            </button>
          </Dialog.Close>

          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={22} strokeWidth={1.6} />
          </button>

          <div className="lightbox-image-wrapper">
            <ProtectedImage
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              unoptimized
              imgStyle={{ objectFit: 'contain' }}
            />
          </div>

          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={22} strokeWidth={1.6} />
          </button>

          <div className="lightbox-counter">
            {currentIndex + 1} / {images.length}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
