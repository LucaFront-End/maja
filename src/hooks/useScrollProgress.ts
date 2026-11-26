import { useEffect, useState, type RefObject } from 'react';

export interface ScrollProgressState {
  progress: number;
  activeStep: number;
}

/**
 * Tracks normalized scroll progress [0, 1] across a tall sticky container
 * and maps it cleanly to discrete chapter indices without scroll-jacking.
 */
export function useScrollProgress(
  containerRef: RefObject<HTMLElement | null>,
  totalSteps: number
): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>({
    progress: 0,
    activeStep: 0,
  });

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      const progress = Math.min(1, Math.max(0, raw));

      const stepFloat = progress * totalSteps;
      const activeStep = Math.min(totalSteps - 1, Math.max(0, Math.floor(stepFloat)));

      setState((prev) => {
        if (
          Math.abs(prev.progress - progress) < 0.002 &&
          prev.activeStep === activeStep
        ) {
          return prev;
        }
        return { progress, activeStep };
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef, totalSteps]);

  return state;
}

/**
 * Smoothly scrolls the window to the exact vertical offset representing `stepIndex`
 * inside a sticky scrollytelling container.
 */
export function scrollToStickyStep(
  containerRef: RefObject<HTMLElement | null>,
  stepIndex: number,
  totalSteps: number
) {
  const el = containerRef.current;
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const containerTop = rect.top + window.scrollY;
  const scrollable = Math.max(1, rect.height - window.innerHeight);
  const targetRatio = (stepIndex + 0.12) / totalSteps;
  const targetY = containerTop + scrollable * Math.min(0.98, Math.max(0, targetRatio));

  window.scrollTo({
    top: targetY,
    behavior: 'smooth',
  });
}
