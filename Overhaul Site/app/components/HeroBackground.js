'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import ProtectedImage from './ProtectedImage';

function isVideoAsset(slide) {
  if (!slide?.src) return false;
  return slide.type === 'video' || /\.(mp4|webm|mov)$/i.test(slide.src);
}

function SlideMedia({ slide, priority = false, loading, onReady }) {
  if (!slide) return null;
  const mediaSrc = slide.resolvedSrc || slide.src;

  if (isVideoAsset(slide)) {
    return (
      <video
        src={mediaSrc}
        autoPlay
        muted
        loop
        playsInline
        onLoadedData={onReady}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: slide.objectPosition || 'center',
          display: 'block',
          pointerEvents: 'none',
        }}
      />
    );
  }

  return (
    <ProtectedImage
      src={mediaSrc}
      alt={slide.title ? `${slide.title} — Ben Power Photography` : 'Photography by Ben Power'}
      fill
      priority={priority}
      loading={loading}
      unoptimized
      onLoad={(e) => {
        const img = e?.currentTarget;
        if (img && typeof img.decode === 'function') {
          img.decode().then(onReady).catch(onReady);
        } else {
          onReady?.();
        }
      }}
      style={{ backgroundColor: 'transparent' }}
      imgStyle={{ objectPosition: slide.objectPosition || 'center' }}
    />
  );
}

export default function HeroBackground({ slides = [], hero }) {
  const slideList = useMemo(
    () => (slides.length > 0 ? slides : hero ? [hero] : []),
    [slides, hero]
  );
  const [step, setStep] = useState(0);
  const [outgoingStep, setOutgoingStep] = useState(null);
  const [initialLoaded, setInitialLoaded] = useState(false);
  const readyStepsRef = useRef(new Set());
  const stepRef = useRef(0);
  const timeoutRef = useRef(null);

  const markStepReady = useCallback((readyStep) => {
    readyStepsRef.current.add(readyStep);
    if (readyStep === 0) {
      setInitialLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (slideList.length <= 1) return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const advanceSlide = () => {
      const current = stepRef.current;
      const next = current + 1;
      const nextSlide = slideList[next % slideList.length];

      if (!isVideoAsset(nextSlide) && !readyStepsRef.current.has(next)) {
        return;
      }

      stepRef.current = next;
      setOutgoingStep(current);
      setStep(next);

      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        readyStepsRef.current.delete(current);
        setOutgoingStep(null);
      }, 480);
    };

    const intervalId = window.setInterval(advanceSlide, 4200);

    return () => {
      window.clearInterval(intervalId);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [slideList]);

  if (slideList.length === 0) {
    return <div style={{ width: '100%', height: '100%', backgroundColor: '#000000' }} />;
  }

  const nextStep = slideList.length > 1 && initialLoaded ? step + 1 : null;
  const visibleSteps = [outgoingStep, step, nextStep].filter((s) => s !== null);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#000000' }}>
      {visibleSteps.map((s) => {
        const slide = slideList[s % slideList.length];
        const isIncomingPreload = s === nextStep;

        return (
          <div
            key={`step-${s}`}
            className="splash-bg-layer"
            style={{
              opacity: isIncomingPreload ? 0 : 1,
              zIndex: s + 1,
            }}
          >
            <SlideMedia
              slide={slide}
              priority={s === 0}
              loading={s > 0 ? 'eager' : undefined}
              onReady={() => markStepReady(s)}
            />
          </div>
        );
      })}
    </div>
  );
}
