import { useEffect, useRef, useState } from 'react';

/**
 * Shared reduced-motion preference check.
 * Safe for SSR / static pre-rendering.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReduced(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return reduced;
}

/**
 * IntersectionObserver hook for scroll-down fade-up / slide-up reveals.
 * Elements animate in as you scroll down into them, remain visible above the
 * viewport, and reset only when scrolled back below the viewport so scrolling
 * down replays the reveal smoothly.
 */
export function useScrollReveal({
  threshold = 0.13,
  rootMargin = '0px 0px -36px 0px',
  once = false,
} = {}) {
  const ref = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [hasIntersected, setHasIntersected] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasIntersected(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once && entry.boundingClientRect.top > 0) {
            // Reset only when element is below the viewport so scrolling down re-triggers it
            setHasIntersected(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold, rootMargin, once, prefersReducedMotion]);

  return { ref, isVisible: prefersReducedMotion || hasIntersected };
}
