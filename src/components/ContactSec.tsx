import type { FC } from 'react';
import Link from 'next/link';

import type { ContactSecProps, ContactSecAnimatedBtnProps, AvailableBadgeProps } from '@/types';

const AnimatedBtn: FC<ContactSecAnimatedBtnProps> = ({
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

const AvailableBadge: FC<AvailableBadgeProps> = ({
  label = 'Available for work',
}) => (
  <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#D4FF24]/30 rounded-full bg-[#D4FF24]/[0.08]">
    <span className="relative flex h-2 w-2" aria-hidden="true">
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#D4FF24] opacity-75 motion-safe:animate-ping" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4FF24] shadow-[0_0_8px_#D4FF24]" />
    </span>
    <span className="font-mono text-[11px] tracking-[0.14em] text-[#D4FF24] uppercase font-medium">
      {label}
    </span>
  </span>
);

const ContactSec: FC<ContactSecProps> = ({
  id = 'contact-banner',
  className = '',
}) => {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative font-sans ${className}`}
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#080B14]/95 p-8 text-center sm:p-14 md:p-16">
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

        {/* Central glow orb (static; CSS-driven) */}
        <div
          aria-hidden="true"
          className="contact-glow pointer-events-none absolute left-1/2 top-1/2 z-0 h-[480px] w-[480px] opacity-30"
          style={{
            background:
              'radial-gradient(circle, #1558C9 0%, rgba(212, 255, 36, 0.1) 40%, transparent 70%)',
          }}
        />

        {/* Static dot grid (CSS) */}
        <div
          aria-hidden="true"
          className="contact-dot-grid pointer-events-none absolute inset-0 z-0"
        />

        {/* Sweeping dotted highlight (CSS keyframes, no canvas/RAF) */}
        <div
          aria-hidden="true"
          className="contact-sweep pointer-events-none absolute inset-0 z-0"
        />

        {/* Content */}
        <div className="reveal relative z-20">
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
        </div>
      </div>
    </section>
  );
};

export default ContactSec;
