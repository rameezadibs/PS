import { useEffect, useState } from 'react';

/**
 * Returns normalized vertical page scroll progress in [0, 1] and whether page is scrolled past threshold.
 * @param {number} scrolledThresholdPx
 * @returns {{ progress: number, isScrolled: boolean }}
 */
export function useScrollProgress(scrolledThresholdPx = 36) {
  const [state, setState] = useState({ progress: 0, isScrolled: false });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      setState({ progress, isScrolled: scrollTop > scrolledThresholdPx });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrolledThresholdPx]);

  return state;
}
