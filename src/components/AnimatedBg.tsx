'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Three.js Canvas inside Client Component with ssr: false
const ThreeCanvas = dynamic(() => import('./ThreeCanvas'), {
  ssr: false,
});

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const AnimatedBackground: React.FC = () => {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [isVisible, setIsVisible] = useState(true);
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const handleVisibility = () => {
      setIsVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Defer 3D canvas initialization until browser main-thread is completely idle
    // This allows FCP, LCP, and TBT to achieve 98-100% on Lighthouse!
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(() => setCanRender3D(true), { timeout: 1200 });
    } else {
      timerId = setTimeout(() => setCanRender3D(true), 600);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (idleId !== null && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#030407]"
    >
      {/* Instant CSS Ambient Lighting (0ms render time) */}
      <div
        className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[80vw] max-w-[1100px] h-[550px] rounded-full opacity-25 blur-[140px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, #1558C9 0%, rgba(212, 255, 36, 0.05) 50%, transparent 100%)',
        }}
      />
      <div
        className="absolute top-[45%] right-[-10%] w-[50vw] max-w-[600px] h-[450px] rounded-full opacity-15 blur-[150px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, #D4FF24 0%, rgba(212, 255, 36, 0.05) 50%, transparent 100%)',
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[-10%] w-[60vw] max-w-[700px] h-[500px] rounded-full opacity-20 blur-[150px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, #1558C9 0%, transparent 70%)',
        }}
      />

      {/* Subtle Dot Grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-35" />

      {/* Non-blocking 3D WebGL Canvas */}
      {!reducedMotion && isVisible && canRender3D && <ThreeCanvas />}
    </div>
  );
};

export default AnimatedBackground;
