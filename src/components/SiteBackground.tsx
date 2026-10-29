'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SiteBackground() {
  const reduce = useReducedMotion() ?? false;

  const gridRef = useRef<HTMLDivElement>(null);
  const brightGridRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const crosshairXRef = useRef<HTMLDivElement>(null);
  const crosshairYRef = useRef<HTMLDivElement>(null);
  const scrollBarRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const radarRef = useRef<HTMLDivElement>(null);
  const pulseRefs = useRef<(HTMLDivElement | null)[]>([]);

  /* ── Mouse tracking (RAF throttled) ─────────────────── */
  useEffect(() => {
    if (reduce) return;
    let rafId = 0;
    let tx = 0;
    let ty = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const w = window.innerWidth;
        const h = window.innerHeight;

        if (spotlightRef.current) {
          gsap.to(spotlightRef.current, {
            x: tx - 400,
            y: ty - 400,
            duration: 0.7,
            ease: 'power3.out',
          });
        }
        if (brightGridRef.current) {
          brightGridRef.current.style.setProperty('--mx', `${tx}px`);
          brightGridRef.current.style.setProperty('--my', `${ty}px`);
        }
        if (crosshairXRef.current) {
          gsap.to(crosshairXRef.current, {
            y: ty,
            duration: 0.35,
            ease: 'power3.out',
          });
        }
        if (crosshairYRef.current) {
          gsap.to(crosshairYRef.current, {
            x: tx,
            duration: 0.35,
            ease: 'power3.out',
          });
        }
        if (readoutRef.current) {
          const px = Math.round((tx / w) * 100);
          const py = Math.round((ty / h) * 100);
          readoutRef.current.textContent = `${String(px).padStart(2, '0')}.${String(py).padStart(2, '0')}`;
        }
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reduce]);

  /* ── Scroll-driven effects ───────────────────────────── */
  useEffect(() => {
    if (reduce) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.to(gridRef.current, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          },
        });
      }

      if (scrollBarRef.current) {
        gsap.fromTo(
          scrollBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          },
        );
      }

      if (scanRef.current) {
        gsap.fromTo(
          scanRef.current,
          { y: '-5vh' },
          {
            y: '105vh',
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          },
        );
      }
    });

    return () => ctx.revert();
  }, [reduce]);

  /* ── Radar rotation + pulse rings ─────────────────────── */
  useEffect(() => {
    if (reduce) return;
    const tl = gsap.timeline({ repeat: -1 });
    if (radarRef.current) {
      tl.to(
        radarRef.current,
        { rotation: 360, duration: 8, ease: 'none', transformOrigin: 'center center' },
        0,
      );
    }
    pulseRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { scale: 0.2, opacity: 0.5 },
        {
          scale: 3,
          opacity: 0,
          duration: 3,
          ease: 'power2.out',
          repeat: -1,
          delay: i * 1,
        },
      );
    });
    return () => {
      tl.kill();
    };
  }, [reduce]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* ── Base cobalt grid ─────────────────────────────── */}
      <div
        ref={gridRef}
        className="absolute inset-[-12%] opacity-[0.14]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(21,88,201,0.6) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(21,88,201,0.6) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* ── Bright lime grid — masked by cursor ──────────── */}
      <div
        ref={brightGridRef}
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(212,255,36,0.7) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(212,255,36,0.7) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(circle 220px at var(--mx, 50%) var(--my, 50%), black 0%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(circle 220px at var(--mx, 50%) var(--my, 50%), black 0%, transparent 100%)',
        }}
      />

      {/* ── Cursor spotlight glow ────────────────────────── */}
      <div
        ref={spotlightRef}
        className="absolute h-[800px] w-[800px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(212,255,36,0.08) 0%, rgba(21,88,201,0.05) 35%, transparent 65%)',
          mixBlendMode: 'screen',
        }}
      />

      {/* ── Cursor crosshairs ────────────────────────────── */}
      <div
        ref={crosshairXRef}
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4FF24]/30 to-transparent will-change-transform"
      />
      <div
        ref={crosshairYRef}
        className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#D4FF24]/30 to-transparent will-change-transform"
      />

      {/* ── HUD corner brackets ──────────────────────────── */}
      <div className="absolute inset-4 sm:inset-6">
        <div className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#D4FF24]/50" />
        <div className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[#D4FF24]/50" />
        <div className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#1558C9]/60" />
        <div className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#1558C9]/60" />
      </div>

      {/* ── Rotating radar (top-right) ───────────────────── */}
      <div className="absolute right-8 top-8 hidden h-20 w-20 items-center justify-center sm:flex">
        <div className="absolute inset-0 rounded-full border border-[#1558C9]/30" />
        <div className="absolute inset-3 rounded-full border border-[#1558C9]/20" />
        <div className="absolute inset-6 rounded-full border border-[#1558C9]/20" />
        <div
          ref={radarRef}
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, transparent 320deg, rgba(212,255,36,0.4) 355deg, transparent 360deg)',
          }}
        />
        <span className="relative h-1 w-1 rounded-full bg-[#D4FF24]/70" />
      </div>

      {/* ── Pulse rings (center emit) ────────────────────── */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          ref={(el) => {
            pulseRefs.current[i] = el;
          }}
          className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4FF24]/15"
          style={{ opacity: 0 }}
        />
      ))}

      {/* ── Live coordinate readout ──────────────────────── */}
      <div className="absolute bottom-6 left-6 hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#8A8F9E]/60 sm:flex">
        <span className="h-1 w-1 rounded-full bg-[#D4FF24]/80 motion-safe:animate-pulse" />
        <span className="text-[#D4FF24]/60">HUD.LIVE</span>
        <span className="text-white/20">//</span>
        <span ref={readoutRef}>00.00</span>
      </div>

      {/* ── Scroll progress bar ──────────────────────────── */}
      <div className="absolute right-2 top-0 bottom-0 w-px bg-white/5">
        <div
          ref={scrollBarRef}
          className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-[#D4FF24] via-[#1558C9] to-transparent"
          style={{ transform: 'scaleY(0)' }}
        />
      </div>

      {/* ── Scan line ────────────────────────────────────── */}
      <div
        ref={scanRef}
        className="absolute inset-x-0 top-0 h-[2px] will-change-transform"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(212,255,36,0.55) 50%, transparent 100%)',
          boxShadow: '0 0 32px 4px rgba(212,255,36,0.22)',
        }}
      />

      {/* ── Noise ────────────────────────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27200%27 height=%27200%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")',
        }}
      />

      {/* ── Vignette ─────────────────────────────────────── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(3,4,7,0.65)_100%)]" />
    </div>
  );
}