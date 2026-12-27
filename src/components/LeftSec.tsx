import type { FC } from 'react';

import type { LeftSecProps } from '@/types';

const ALIGN: Record<'left' | 'center', { wrap: string; bar: string }> = {
  left: { wrap: 'text-left items-start', bar: 'mr-auto' },
  center: { wrap: 'text-center items-center', bar: 'mx-auto' },
};

const LeftSec: FC<LeftSecProps> = ({
  heading,
  title,
  subheading,
  align = 'left',
  withAccentBar = false,
}) => {
  const a = ALIGN[align];

  return (
    <div className={`flex flex-col font-display ${a.wrap}`}>
      {/* Eyebrow */}
      {heading && (
        <span className="mb-3 inline-block font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D4FF24]">
          {heading}
        </span>
      )}

      {/* Main Title */}
      {title && (
        <h2 className="mb-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-[1.1] tracking-tight text-[#F4F5F8]">
          {title}
        </h2>
      )}

      {/* Accent separator */}
      {withAccentBar && (
        <span
          aria-hidden="true"
          className={`mb-4 block h-[2px] w-20 rounded-full bg-gradient-to-r from-[#D4FF24] via-[#1558C9] to-transparent ${a.bar}`}
        />
      )}

      {/* Subheading */}
      {subheading && (
        <p className="max-w-2xl font-sans text-base font-normal leading-relaxed text-[#8A8F9E] sm:text-lg">
          {subheading}
        </p>
      )}
    </div>
  );
};

export default LeftSec;
