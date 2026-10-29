'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa6';

import type { AnimatedBtnProps } from '@/types';

const AnimatedBtn: React.FC<AnimatedBtnProps> = ({
  title,
  subtitle,
  href,
  withArrow = true,
  external = false,
  className = '',
}) => {
  const isExternal = external || /^https?:\/\//.test(href);

  const linkProps = isExternal
    ? { href, target: '_blank' as const, rel: 'noopener noreferrer' as const }
    : { href };

  return (
    <motion.div
      className={`relative inline-block ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ y: 1 }}
      transition={{ type: 'spring', stiffness: 450, damping: 25 }}
    >
      <Link
        {...linkProps}
        aria-label={subtitle ? `${title} — ${subtitle}` : title}
        className="
          group relative inline-flex items-center justify-center gap-2.5
          min-w-[11rem] px-7 py-3.5
          rounded-xl border border-[#1558C9] bg-[#080B14]
          font-mono text-xs font-bold tracking-wider uppercase text-[#F4F5F8]
          cursor-pointer select-none overflow-hidden
          transition-all duration-200 ease-out
          shadow-[0_4px_16px_rgba(0,0,0,0.5),0_0_15px_rgba(21,88,201,0.2)]
          hover:border-[#D4FF24]
          hover:text-[#030407]
          hover:bg-[#D4FF24]
          hover:shadow-[0_0_25px_rgba(212,255,36,0.45),0_8px_24px_rgba(0,0,0,0.6)]
          focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-[#D4FF24]
          focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]
        "
      >
        {/* Subtle brutalist corner accents */}
        <span
          aria-hidden="true"
          className="absolute -top-1 -left-1 h-2 w-2 border-t-2 border-l-2 border-[#D4FF24] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-1 -right-1 h-2 w-2 border-b-2 border-r-2 border-[#1558C9] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />

        {/* Shine sweep */}
        <span
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none rounded-xl"
        >
          <span
            className="
              absolute top-0 -left-[100%] h-full w-[50%]
              bg-gradient-to-r from-transparent via-white/25 to-transparent
              -skew-x-12
              transition-[left] duration-700 ease-out
              group-hover:left-[140%]
            "
          />
        </span>

        {/* Text transition */}
        <span className="relative inline-grid place-items-center">
          <span
            className="
              col-start-1 row-start-1
              transition-all duration-200 ease-out
              group-hover:-translate-y-full group-hover:opacity-0
            "
          >
            {title}
          </span>
          {subtitle && (
            <span
              className="
                col-start-1 row-start-1
                translate-y-full opacity-0
                transition-all duration-200 ease-out
                group-hover:translate-y-0 group-hover:opacity-100
              "
            >
              {subtitle}
            </span>
          )}
        </span>

        {/* Arrow icon */}
        {withArrow && (
          <FaArrowRight
            aria-hidden="true"
            className="
              text-xs
              transition-transform duration-200 ease-out
              group-hover:translate-x-1
            "
          />
        )}
      </Link>
    </motion.div>
  );
};

export default AnimatedBtn;
