import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight, FiMapPin, FiBriefcase, FiCode } from 'react-icons/fi';

import type { AboutSecProps, StatItem } from '@/types';

/* ─── Defaults ─── */
const DEFAULT_STATS: StatItem[] = [
  { label: 'Based in', value: 'Karachi, PK', Icon: FiMapPin },
  { label: 'Currently', value: 'Full-stack at Digitano', Icon: FiBriefcase },
  { label: 'Working with', value: 'React, Next.js & React Native', Icon: FiCode },
];

const HIGHLIGHTS = ['Haad Sheikh', 'SMIT', 'Hybrid Innovations', 'SmW Global', 'Digitano', 'Karachi'];
const ESCAPE_RX = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const HIGHLIGHT_RX = new RegExp(`(${HIGHLIGHTS.map(ESCAPE_RX).join('|')})`, 'g');

function renderDescription(text: string) {
  return text.split(HIGHLIGHT_RX).map((part, i) =>
    HIGHLIGHTS.includes(part) ? (
      <strong key={i} className="font-medium text-white/95">{part}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

/** Split title at first "with" — lead white, tail gradient */
function renderTitle(title: string) {
  const clean = title.replace(/\.$/, '');
  const match = clean.match(/\s+with\s+/i);
  if (match && match.index && match.index > 0) {
    const lead = clean.slice(0, match.index).trim();
    const tail = clean.slice(match.index + match[0].length).trim();
    return (
      <>
        {lead}{' '}
        <span className="bg-gradient-to-r from-[#D4FF24] via-[#B8E800] to-[#9BE600] bg-clip-text text-transparent">
          {tail}
        </span>
        <span className="text-[#D4FF24]">.</span>
      </>
    );
  }
  return <>{clean}<span className="text-[#D4FF24]">.</span></>;
}

/* ─── Component ─── */
export default function AboutSec({
  badge = 'A little about me',
  title = 'I build web and mobile apps that feel simple to use.',
  description = '',
  imageSrc = '/Images/mypic.webp',
  imageAlt = 'Haad Sheikh, full-stack developer in Karachi',
  stats = DEFAULT_STATS,
  availability = 'Open to new work',
  ctaPrimary = { label: 'Read my story', href: '/about' },
  ctaSecondary = { label: 'Say hello', href: '/contact' },
}: AboutSecProps) {
  return (
    <section className="relative z-10 px-6 py-20 sm:px-10 lg:px-16 max-w-7xl mx-auto">
      {/* ═══════ SECTION HEADING ═══════ */}
      <header className="reveal mb-14 lg:mb-20 max-w-4xl">
        {/* overline */}
        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-10 bg-gradient-to-r from-[#D4FF24] to-transparent" />
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#D4FF24]/90 font-medium">
            {badge}
          </span>
        </div>

        {/* main heading */}
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[3.25rem] font-medium tracking-tight text-white leading-[1.1]">
          {renderTitle(title)}
        </h2>
      </header>

      {/* ═══════ CONTENT GRID ═══════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* ─── IMAGE ─── */}
        <div className="reveal lg:col-span-5 relative">
          <div className="relative mx-auto max-w-[420px]">
            <div className="relative overflow-hidden rounded-[1.75rem] p-1.5 bg-gradient-to-b from-white/[0.08] to-white/[0.02] ring-1 ring-white/10">
              <div className="relative h-[440px] sm:h-[500px] w-full overflow-hidden rounded-[1.4rem]">
                <div className="about-parallax relative h-full w-full">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 420px, 90vw"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/40 to-transparent"
                />
              </div>
            </div>

            {/* availability pill */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0F1A] px-4 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
              <span className="text-xs font-medium text-white/85 whitespace-nowrap">
                {availability}
              </span>
            </div>
          </div>
        </div>

        {/* ─── TEXT + STATS + CTAs ─── */}
        <div
          className="reveal lg:col-span-7 lg:pt-2"
          style={{ '--reveal-delay': '80ms' } as CSSProperties}
        >
          <p className="font-sans text-base sm:text-lg leading-[1.85] text-[#9CA3B4]">
            {renderDescription(description)}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-white/10">
            {stats.map(({ label, value, Icon }: StatItem, i: number) => (
              <div
                key={label}
                className={`reveal ${i === 0 ? 'sm:pr-5' : 'sm:px-5'}`}
                style={{ '--reveal-delay': `${120 + i * 80}ms` } as CSSProperties}
              >
                <div className="flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.18em] text-[#8A8F9E]">
                  {Icon && <Icon size={12} className="text-[#D4FF24]/80" />}
                  {label}
                </div>
                <div className="mt-1.5 text-base font-medium text-white/90">{value}</div>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={ctaPrimary.href}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#030407] transition-all duration-300 hover:bg-[#D4FF24] hover:shadow-[0_8px_30px_rgba(212,255,36,0.25)]"
            >
              {ctaPrimary.label}
              <FiArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              href={ctaSecondary.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/85 transition-all duration-300 hover:border-white/40 hover:bg-white/5"
            >
              {ctaSecondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
