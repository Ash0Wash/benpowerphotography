'use client';

import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ProtectedImage from './ProtectedImage';

const SCROLL_DISMISS_ANIMATION_MS = 280;
const FALLBACK_DISMISS_TRANSFORM = 'translate3d(0, 18px, 0) scale(0.92)';

function computeSlideBackTarget(wrapperEl, currentImage) {
  if (!wrapperEl || !currentImage?.src) {
    return { transform: FALLBACK_DISMISS_TRANSFORM, hasTargetTile: false };
  }

  const wrapperRect = wrapperEl.getBoundingClientRect();
  if (wrapperRect.width <= 0 || wrapperRect.height <= 0) {
    return { transform: FALLBACK_DISMISS_TRANSFORM, hasTargetTile: false };
  }

  let targetRect = null;
  const candidates = document.querySelectorAll('[data-lightbox-src]');
  for (const el of candidates) {
    if (el.getAttribute('data-lightbox-src') === currentImage.src) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetRect = rect;
        break;
      }
    }
  }

  if (
    !targetRect ||
    targetRect.bottom < -180 ||
    targetRect.top > window.innerHeight + 180
  ) {
    return { transform: FALLBACK_DISMISS_TRANSFORM, hasTargetTile: false };
  }

  const imgEl = wrapperEl.querySelector('img');
  const natW = currentImage.width || imgEl?.naturalWidth || 0;
  const natH = currentImage.height || imgEl?.naturalHeight || 0;

  let renderedW = wrapperRect.width;
  let renderedH = wrapperRect.height;
  if (natW > 0 && natH > 0) {
    const imgAspect = natW / natH;
    const boxAspect = wrapperRect.width / wrapperRect.height;
    if (boxAspect > imgAspect) {
      renderedH = wrapperRect.height;
      renderedW = renderedH * imgAspect;
    } else {
      renderedW = wrapperRect.width;
      renderedH = renderedW / imgAspect;
    }
  }

  const fromCenterX = wrapperRect.left + wrapperRect.width / 2;
  const fromCenterY = wrapperRect.top + wrapperRect.height / 2;
  const toCenterX = targetRect.left + targetRect.width / 2;
  const toCenterY = targetRect.top + targetRect.height / 2;

  const dx = toCenterX - fromCenterX;
  const dy = toCenterY - fromCenterY;
  const scale = Math.max(
    0.08,
    Math.min(targetRect.width / renderedW, targetRect.height / renderedH)
  );

  return {
    transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
    hasTargetTile: true,
  };
}

export default function Lightbox({ images, currentIndex, isOpen, onClose, onPrev, onNext }) {
  const onCloseRef = useRef(onClose);
  const wrapperRef = useRef(null);
  const currentImageRef = useRef(null);
  const [dismissVisuals, setDismissVisuals] = useState(null);

  const currentImage = images?.[currentIndex];

  useEffect(() => {
    onCloseRef.current = onClose;
    currentImageRef.current = currentImage;
  }, [onClose, currentImage]);

  const isScrollClosing = Boolean(isOpen && dismissVisuals?.closing);
  const isScrollAnimating = Boolean(isScrollClosing && dismissVisuals?.active);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (isScrollClosing) return;
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isScrollClosing, onPrev, onNext]);

  useEffect(() => {
    if (!isOpen || !dismissVisuals?.closing) return;

    let rafInner = 0;
    let timerId = 0;
    const rafOuter = window.requestAnimationFrame(() => {
      rafInner = window.requestAnimationFrame(() => {
        setDismissVisuals((prev) => (prev?.closing ? { ...prev, active: true } : prev));
        timerId = window.setTimeout(() => {
          setDismissVisuals(null);
          onCloseRef.current?.();
        }, SCROLL_DISMISS_ANIMATION_MS);
      });
    });

    return () => {
      window.cancelAnimationFrame(rafOuter);
      window.cancelAnimationFrame(rafInner);
      window.clearTimeout(timerId);
    };
  }, [isOpen, dismissVisuals?.closing]);

  useEffect(() => {
    if (!isOpen) return;

    let closed = false;
    let wheelTravel = 0;
    let touchStart = null;
    let readyForNativeScroll = false;
    const initialScrollY = window.scrollY;
    const initialScrollX = window.scrollX;

    const closeFromScroll = () => {
      if (closed) return;
      closed = true;

      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        setDismissVisuals(null);
        onCloseRef.current?.();
        return;
      }

      const { transform, hasTargetTile } = computeSlideBackTarget(
        wrapperRef.current,
        currentImageRef.current
      );
      setDismissVisuals({
        closing: true,
        active: false,
        targetTransform: transform,
        hasTargetTile,
      });
    };

    // Defer native scroll checks one frame so dialog focus/lock setup cannot self-dismiss.
    const rafId = window.requestAnimationFrame(() => {
      readyForNativeScroll = true;
    });

    const handleWheel = (e) => {
      if (e.ctrlKey) return;
      wheelTravel += Math.hypot(e.deltaX, e.deltaY);
      if (wheelTravel >= 4) {
        closeFromScroll();
      }
    };

    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else {
        touchStart = null;
      }
    };

    const handleTouchMove = (e) => {
      if (!touchStart || e.touches.length !== 1) {
        touchStart = null;
        return;
      }
      const dy = Math.abs(e.touches[0].clientY - touchStart.y);
      const dx = Math.abs(e.touches[0].clientX - touchStart.x);
      if (dy > 14 || dx > 20) {
        closeFromScroll();
      }
    };

    const handleTouchEnd = () => {
      touchStart = null;
    };

    const handleScroll = () => {
      if (!readyForNativeScroll) return;
      if (
        Math.abs(window.scrollY - initialScrollY) >= 2 ||
        Math.abs(window.scrollX - initialScrollX) >= 2
      ) {
        closeFromScroll();
      }
    };

    window.addEventListener('wheel', handleWheel, { capture: true, passive: true });
    window.addEventListener('touchstart', handleTouchStart, { capture: true, passive: true });
    window.addEventListener('touchmove', handleTouchMove, { capture: true, passive: true });
    window.addEventListener('touchend', handleTouchEnd, { capture: true, passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { capture: true, passive: true });
    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', handleWheel, { capture: true });
      window.removeEventListener('touchstart', handleTouchStart, { capture: true });
      window.removeEventListener('touchmove', handleTouchMove, { capture: true });
      window.removeEventListener('touchend', handleTouchEnd, { capture: true });
      window.removeEventListener('touchcancel', handleTouchEnd, { capture: true });
      window.removeEventListener('scroll', handleScroll, { capture: true });
    };
  }, [isOpen]);

  if (!currentImage) return null;

  const wrapperClosingStyle = isScrollClosing
    ? {
        transform: isScrollAnimating ? dismissVisuals.targetTransform : 'translate3d(0, 0, 0) scale(1)',
        opacity: isScrollAnimating && !dismissVisuals.hasTargetTile ? 0 : 1,
      }
    : undefined;

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setDismissVisuals(null);
          onClose();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay
          className={`lightbox-overlay open${isScrollAnimating ? ' lightbox-overlay--closing' : ''}`}
        />
        <Dialog.Content
          className={`lightbox-content${isScrollClosing ? ' lightbox-content--closing' : ''}`}
          aria-describedby={undefined}
        >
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

          <div
            ref={wrapperRef}
            className={`lightbox-image-wrapper${isScrollClosing ? ' lightbox-image-wrapper--closing' : ''}`}
            style={wrapperClosingStyle}
          >
            <ProtectedImage
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              unoptimized
              style={{ backgroundColor: 'transparent' }}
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
