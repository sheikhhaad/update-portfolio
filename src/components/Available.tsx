'use client';

import React from 'react';

import type { AvailableProps } from '@/types';

const Available: React.FC<AvailableProps> = ({
  label = 'Available for new projects',
  className = '',
}) => {
  return (
    <div
      role="status"
      aria-label={label}
      className={`inline-flex items-center gap-2.5 rounded-full
        border border-[#D4FF24]/30 bg-[#D4FF24]/10 px-3.5 py-1.5 backdrop-blur-md
        font-mono text-xs font-semibold tracking-wider uppercase text-[#D4FF24]
        shadow-[0_0_15px_rgba(212,255,36,0.15)]
        ${className}`}
    >
      {/* Pulsing beacon */}
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4FF24] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4FF24] shadow-[0_0_8px_#D4FF24]" />
      </span>

      <span>{label}</span>
    </div>
  );
};

export default Available;
