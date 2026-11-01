'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';

import type { LeftSecProps } from '@/types';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const ALIGN: Record<'left' | 'center' | 'right', { wrap: string; bar: string }> = {
  left: { wrap: 'text-left items-start', bar: 'mr-auto' },
  center: { wrap: 'text-center items-center', bar: 'mx-auto' },
  right: { wrap: 'text-right items-end', bar: 'ml-auto' },
};

const LeftSec: React.FC<LeftSecProps> = ({
  heading,
  title,
  subheading,
  as: Heading = 'h2',
  align = 'left',
  className = '',
  animated = false,
  withAccentBar = false,
}) => {
  const a = ALIGN[align];

  const wrapperMotion = animated
    ? {
        variants: containerVariants,
        initial: 'hidden' as const,
        whileInView: 'visible' as const,
        viewport: { once: true, amount: 0.3 },
      }
    : { initial: false as const };

  const itemMotion = animated ? { variants: itemVariants } : {};

  return (
    <motion.div
      {...wrapperMotion}
      className={`flex flex-col font-display ${a.wrap} ${className}`}
    >
      {/* Eyebrow / Technical Tag */}
      {heading && (
        <motion.span
          {...itemMotion}
          className="mb-3 inline-block font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D4FF24]"
        >
          {heading}
        </motion.span>
      )}

      {/* Main Title */}
      {title && (
        <motion.div {...itemMotion}>
          <Heading
            className="mb-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-[1.1] tracking-tight text-[#F4F5F8]"
          >
            {title}
          </Heading>
        </motion.div>
      )}

      {/* Accent separator */}
      {withAccentBar && (
        <motion.span
          {...itemMotion}
          aria-hidden="true"
          className={`mb-4 block h-[2px] w-20 rounded-full bg-gradient-to-r from-[#D4FF24] via-[#1558C9] to-transparent ${a.bar}`}
        />
      )}

      {/* Subheading */}
      {subheading && (
        <motion.p
          {...itemMotion}
          className="max-w-2xl font-sans text-base font-normal leading-relaxed text-[#8A8F9E] sm:text-lg"
        >
          {subheading}
        </motion.p>
      )}
    </motion.div>
  );
};

export default LeftSec;
