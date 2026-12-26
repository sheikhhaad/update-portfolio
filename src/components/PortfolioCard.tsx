import type { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaExternalLinkAlt } from 'react-icons/fa';

import type { PortfolioCardProps } from '@/types';

const PortfolioCard: FC<PortfolioCardProps> = ({
  name,
  Img,
  id,
  slug,
  link,
  category = 'Web App',
  problem,
  outcome,
  className = '',
}) => {
  // Internal detail route: /collection/<slug>
  const detailHref = `/collection/${slug}`;
  const isExternalLink = /^https?:\/\//.test(link || '');

  return (
    <div
      className={`
        group relative flex h-full flex-col overflow-hidden
        rounded-2xl border border-white/10 bg-[#080B14]/95
        transition-all duration-300 hover:-translate-y-1 hover:border-[#1558C9]
        hover:shadow-[0_12px_32px_rgba(0,0,0,0.8),0_0_20px_rgba(21,88,201,0.25)]
        motion-reduce:hover:translate-y-0
        ${className}
      `}
    >
      {/* Brutalist Window Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#1558C9]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-[#D4FF24]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden="true" />
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#8A8F9E]">
          <span>{"//"} {slug}</span>
        </div>
      </div>

      {/* Image Container with Hover Details */}
      <div className="relative min-h-[220px] w-full flex-1 overflow-hidden bg-black/60">
        <Image
          src={Img}
          alt={`${name} — preview`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Tactical Hover Overlay */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#030407] via-[#030407]/90 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          {problem && (
            <div className="mb-2">
              <span className="font-mono text-[10px] font-bold tracking-widest text-[#D4FF24] uppercase block">
                PROBLEM
              </span>
              <p className="font-sans text-sm text-[#F4F5F8] line-clamp-2">
                {problem}
              </p>
            </div>
          )}

          {outcome && (
            <div>
              <span className="font-mono text-[10px] font-bold tracking-widest text-[#1558C9] uppercase block">
                SOLUTION &amp; IMPACT
              </span>
              <p className="font-sans text-sm text-[#8A8F9E] line-clamp-2">
                {outcome}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex shrink-0 items-center justify-between border-t border-white/10 bg-[#080B14] p-4">
        <div>
          <h4 className="font-display font-bold text-[#F4F5F8] group-hover:text-white transition-colors">
            {name}
          </h4>
          <span className="font-mono text-[10px] text-[#8A8F9E]">
            ID: #{String(id).padStart(2, '0')}
          </span>
        </div>

        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-semibold text-[#D4FF24] group-hover:border-[#D4FF24]/40 group-hover:bg-[#D4FF24]/10 transition-all">
          {category}
        </span>
      </div>

      {/* Full-card internal detail link (accessible, keyboard focusable) */}
      <Link
        href={detailHref}
        aria-label={`${name} — ${category}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24] focus-visible:ring-inset"
      />

      {/* External live link button (bottom-right overlay, above card link) */}
      {isExternalLink && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${name} live`}
          className="absolute bottom-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#030407] text-[#D4FF24] transition-all duration-200 hover:bg-[#D4FF24] hover:text-[#030407]"
        >
          <FaExternalLinkAlt size={14} aria-hidden="true" />
        </a>
      )}
    </div>
  );
};

export default PortfolioCard;
