import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useScrollReveal';

const LOADER_SESSION_KEY = 'techwave_intro_seen';

/**
 * Brief initial splash loader inspired by SK Wheels' scaleUp + loaderOut sequence.
 * Runs once per browser session and is skipped when reduced motion is preferred.
 */
export default function PageLoader() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem(LOADER_SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible || prefersReducedMotion) return undefined;

    try {
      window.sessionStorage.setItem(LOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1250);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  if (!visible || prefersReducedMotion) return null;

  return (
    <div className="page-loader" aria-hidden="true">
      <div className="page-loader-inner flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.22em] text-white sm:text-base">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F07832]" />
        <span>Techwave Enterprises</span>
      </div>
    </div>
  );
}
