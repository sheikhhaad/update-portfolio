'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DEFAULT_ITEMS } from '@/mock/skills';
import type { MarqueeProps } from '@/types';

/** 4 copies → guaranteed seamless even if group width < viewport */
const COPIES = 4;
const SHIFT_PERCENT = -(100 / COPIES); // -25%

const Marquee: React.FC<MarqueeProps> = ({
  items = DEFAULT_ITEMS,
  speed = 24,
  className = '',
}) => {
  if (!items?.length) return null;

  const renderGroup = (hidden: boolean) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {items.map((item, i) => (
        <React.Fragment key={`${i}-${String(item)}`}>
          <span className="whitespace-nowrap px-5 font-display text-[clamp(1rem,1.8vw,1.4rem)] font-extrabold uppercase tracking-[0.12em] text-[#f4f5f8] transition-colors duration-200 hover:text-[#d4ff24]">
            {item}
          </span>
          <span
            className="shrink-0 text-[#d4ff24] opacity-85"
            aria-hidden="true"
          >
            ✦
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <motion.section
      className={`group relative w-full overflow-hidden border-y border-white/10 bg-[#030407] py-4 select-none ${className}`}
      aria-label="Capabilities ticker"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* mask on WRAP (not section) → borders stay crisp */}
      <div className="marquee-wrap relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div
          className="marquee-track flex w-max  group-focus-within:[animation-play-state:paused]"
          style={{
            animationName: 'marquee-scroll',
            animationDuration: `${speed}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            '--marquee-shift': `${SHIFT_PERCENT}%`,
          } as React.CSSProperties}
        >
          {Array.from({ length: COPIES }).map((_, i) => (
            <React.Fragment key={i}>{renderGroup(i !== 0)}</React.Fragment>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-scroll {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(var(--marquee-shift, -25%), 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none !important; }
          .marquee-wrap  { overflow-x: auto; }
          .marquee-wrap::-webkit-scrollbar { height: 4px; }
          .marquee-wrap::-webkit-scrollbar-thumb { background: rgba(212,255,36,0.4); border-radius: 2px; }
        }
      `}</style>
    </motion.section>
  );
};

export default Marquee;