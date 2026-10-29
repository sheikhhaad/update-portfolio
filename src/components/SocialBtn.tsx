'use client';

import React from 'react';
import { motion } from 'framer-motion';

import type { SocialBtnProps } from '@/types';

const SocialBtn: React.FC<SocialBtnProps> = ({
  path,
  Icon,
  label,
  styling = '',
  size = 18,
  showTooltip = true,
  hoverRotate = 8,
}) => {
  return (
    <motion.a
      href={path}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`
        group relative inline-flex items-center justify-center
        min-h-[44px] min-w-[44px]
        font-sans transition-colors
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-[#D4FF24]
        focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]
        rounded-xl
        ${styling}
      `}
      whileHover={{ scale: 1.08, rotate: hoverRotate }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <Icon size={size} aria-hidden="true" />

      {/* Tooltip */}
      {showTooltip && (
        <span
          role="tooltip"
          className="
            pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2
            whitespace-nowrap rounded border border-white/10 bg-[#080B14]
            px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#D4FF24]
            opacity-0 translate-y-1 shadow-lg
            transition-all duration-150
            group-hover:opacity-100 group-hover:translate-y-0
            group-focus-visible:opacity-100 group-focus-visible:translate-y-0
          "
        >
          {label}
        </span>
      )}
    </motion.a>
  );
};

export default SocialBtn;
