import type { FC } from 'react';
import Link from 'next/link';

const AnimatedBtn: FC<{ title: string; href: string }> = ({ title, href }) => (
  <Link
    href={href}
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

const AvailableBadge: FC = () => (
  <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#D4FF24]/30 rounded-full bg-[#D4FF24]/[0.08]">
    <span className="relative flex h-2 w-2" aria-hidden="true">
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#D4FF24] opacity-75 motion-safe:animate-ping" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4FF24] shadow-[0_0_8px_#D4FF24]" />
    </span>
    <span className="font-mono text-[11px] tracking-[0.14em] text-[#D4FF24] uppercase font-medium">
      Open to new work
    </span>
  </span>
);

const ContactSec: FC = () => {
  const id = 'contact-banner';

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative font-sans"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#080B14]/95 p-8 text-center sm:p-14 md:p-16">
        {/* Central glow + quiet dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 opacity-30"
          style={{
            background:
              'radial-gradient(circle, #1558C9 0%, rgba(212, 255, 36, 0.1) 40%, transparent 70%)',
          }}
        />

        <div
          aria-hidden="true"
          className="contact-dot-grid pointer-events-none absolute inset-0 z-0"
        />

        {/* Content */}
        <div className="reveal relative z-20">
          <div className="mb-6 flex justify-center">
            <AvailableBadge />
          </div>

          <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[#8A8F9E]">
            Have something in mind?
          </p>

          <h2
            id={`${id}-heading`}
            className="m-0 font-display text-2xl font-semibold leading-[1.15] tracking-tight text-[#F4F5F8] sm:text-3xl md:text-4xl lg:text-5xl"
          >
            Let&apos;s build something{' '}
            <span className="text-[#D4FF24]">useful.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-sans text-base text-[#8A8F9E] sm:text-lg">
            A new web app, a frontend that needs rescuing or a full MERN build
            — tell me what you&apos;re working on and where you&apos;re stuck.
            I&apos;ll tell you honestly if I&apos;m a good fit.
          </p>

          <div className="mx-auto my-8 flex max-w-[220px] items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#1558C9] to-transparent" />
            <span className="font-mono text-xs text-[#D4FF24]" aria-hidden="true">
              ✦
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4FF24] to-transparent" />
          </div>

          <AnimatedBtn title="Start a conversation" href="/contact" />
        </div>
      </div>
    </section>
  );
};

export default ContactSec;
