'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

import type { ContactSecProps, ContactSecAnimatedBtnProps, AvailableBadgeProps } from '@/types';

const AnimatedBtn: React.FC<ContactSecAnimatedBtnProps> = ({
  title,
  href,
  external = false,
}) => {
  const isExternal = external || /^https?:\/\//.test(href);

  const linkProps = isExternal
    ? { href, target: '_blank' as const, rel: 'noopener noreferrer' as const }
    : { href };

  return (
    <Link
      {...linkProps}
      className="
        group relative inline-flex items-center gap-3
        px-8 py-4
        border border-[#D4FF24] rounded-xl
        bg-[#D4FF24] text-[#030407]
        font-mono text-sm font-semibold tracking-[0.16em] uppercase
        overflow-hidden no-underline cursor-pointer
        transition-all duration-300 ease-out
        shadow-[0_0_25px_rgba(212,255,36,0.4),0_0_50px_rgba(21,88,201,0.2)]
        hover:scale-105 hover:bg-white hover:border-white
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-[#D4FF24]
        focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]
      "
    >
      <span className="relative z-10">{title}</span>

      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
        className="relative z-10 transition-transform duration-300 ease-out group-hover:translate-x-1"
      >
        <path
          d="M1 7h12M7 1l6 6-6 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
};

const AvailableBadge: React.FC<AvailableBadgeProps> = ({
  label = 'Available for work',
}) => (
  <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#D4FF24]/30 rounded-full bg-[#D4FF24]/10 backdrop-blur-md">
    <span className="relative flex h-2 w-2" aria-hidden="true">
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#D4FF24] opacity-75 animate-ping" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4FF24] shadow-[0_0_8px_#D4FF24]" />
    </span>
    <span className="font-mono text-[11px] tracking-[0.14em] text-[#D4FF24] uppercase font-medium">
      {label}
    </span>
  </span>
);

const ContactSec: React.FC<ContactSecProps> = ({
  id = 'contact-banner',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      startTime = performance.now();
    };

    const drawStatic = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);
      const step = 32;
      ctx.fillStyle = 'rgba(21, 88, 201, 0.15)';
      for (let x = step; x < w; x += step) {
        for (let y = step; y < h; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawAnimated = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const step = 32;
      const t = (now - startTime) / 1000;
      const period = 6.5;
      const progress = (t % period) / period;
      const sweepX = progress * (w + 400) - 200;

      for (let x = step; x < w; x += step) {
        for (let y = step; y < h; y += step) {
          const dist = Math.abs(x - sweepX);
          const intensity = Math.max(0, 1 - dist / 240);
          const isLime = intensity > 0.4;
          const alpha = 0.08 + intensity * 0.35;
          const r = 1 + intensity * 1.2;

          ctx.fillStyle = isLime
            ? `rgba(212, 255, 36, ${alpha})`
            : `rgba(21, 88, 201, ${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(drawAnimated);
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReducedMotion) {
      drawStatic();
      return () => window.removeEventListener('resize', resize);
    }

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!raf) raf = requestAnimationFrame(drawAnimated);
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      io.disconnect();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = containerRef.current;
    const glow = glowRef.current;
    if (!el || !glow || prefersReducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 50;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 50;
    };

    const animate = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      glow.style.transform = `translate(calc(-50% + ${curX}px), calc(-50% + ${curY}px))`;
      raf = requestAnimationFrame(animate);
    };

    el.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(animate);

    return () => {
      el.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative font-sans ${className}`}
    >
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#080B14]/85 p-8 text-center sm:p-14 md:p-16 backdrop-blur-2xl"
      >
        {/* Brutalist technical corner accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-[#D4FF24]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r-2 border-t-2 border-[#1558C9]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-[#1558C9]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-[#D4FF24]"
        />

        {/* Central glow orb */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 will-change-transform opacity-30"
          style={{
            background:
              'radial-gradient(circle, #1558C9 0%, rgba(212, 255, 36, 0.1) 40%, transparent 70%)',
          }}
        />

        {/* Dot-grid canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />

        {/* Content */}
        <motion.div
          className="relative z-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 flex justify-center">
            <AvailableBadge />
          </div>

          <p className="mb-4 font-mono text-sm uppercase tracking-[0.25em] text-[#8A8F9E]">
            {"//"} READY FOR NEXT COLLABORATION
          </p>

          <h2
            id={`${id}-heading`}
            className="m-0 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F4F5F8] leading-[1.15]"
          >
            LET&apos;S BUILD YOUR
            <br />
            NEXT <span className="text-[#D4FF24]">BREAKTHROUGH.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-sans text-base sm:text-lg text-[#8A8F9E]">
            High-performance web applications, modern MERN architectures, and creative front-ends built to convert.
          </p>

          <div className="mx-auto my-8 flex max-w-[220px] items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#1558C9] to-transparent" />
            <span className="font-mono text-xs text-[#D4FF24]">✦</span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4FF24] to-transparent" />
          </div>

          <AnimatedBtn title="Start a Conversation" href="/contact" />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSec;