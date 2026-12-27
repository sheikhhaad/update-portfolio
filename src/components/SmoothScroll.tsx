'use client';

import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;

    // Lenis runs a single internal RAF loop (autoRaf) and exposes it natively.
    // No extra ticker or animation loop is created.
    const setup = () => {
      lenis?.destroy();
      lenis = null;
      if (media.matches) return;

      lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1,
        autoRaf: true,
        anchors: true,
        respectReducedMotion: true,
      });
    };

    setup();
    media.addEventListener('change', setup);

    return () => {
      media.removeEventListener('change', setup);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
