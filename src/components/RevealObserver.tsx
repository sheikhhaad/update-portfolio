'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Reveals elements using the shared `.reveal` / `.reveal-stagger` CSS primitives.
 * One observer for the whole document, zero React re-renders, and elements are
 * unobserved as soon as they become visible. Re-runs on route changes.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal, .reveal-stagger');
    if (!nodes.length) return;

    const revealAll = () => {
      nodes.forEach((node) => node.setAttribute('data-reveal', 'visible'));
    };

    if (!('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    // Reduced-motion users get everything immediately (CSS also forces it).
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-reveal', 'visible');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
