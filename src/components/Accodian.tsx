'use client';

import React, { useId } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

import type { AccordionProps } from '@/types';

const Accordion: React.FC<AccordionProps> = ({
  title,
  description,
  icon,
  isOpen,
  onToggle,
  className = '',
}) => {
  const uid = useId();
  const contentId = `accordion-content-${uid}`;
  const buttonId = `accordion-button-${uid}`;
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors duration-200 backdrop-blur-xl ${
        isOpen
          ? 'border-[#D4FF24]/40 bg-[#080B14]/95 shadow-[0_0_20px_rgba(212,255,36,0.06)]'
          : 'border-white/10 bg-[#080B14]/70 hover:border-white/20 hover:bg-[#080B14]/90'
      } ${className}`}
    >
      {/* Trigger */}
      <button
        type="button"
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={onToggle}
        className="
          flex w-full cursor-pointer items-center justify-between gap-4
          p-5 text-left text-[#F4F5F8]
          focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-[#D4FF24]
          sm:p-6
        "
      >
        <div className="flex items-center gap-3">
          {icon && (
            <span className="text-lg text-[#1558C9]" aria-hidden="true">
              {icon}
            </span>
          )}
          <span className="font-display text-base font-bold sm:text-lg md:text-xl">
            {title}
          </span>
        </div>

        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
            isOpen
              ? 'border-[#D4FF24] bg-[#D4FF24] text-[#030407]'
              : 'border-white/10 bg-white/[0.04] text-[#8A8F9E]'
          }`}
          aria-hidden="true"
        >
          {isOpen ? <FiMinus className="text-sm" /> : <FiPlus className="text-sm" />}
        </span>
      </button>

      {/* Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            id={contentId}
            role="region"
            aria-labelledby={buttonId}
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.25,
              ease: 'easeOut',
            }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/5 px-5 pb-6 pt-4 sm:px-6">
              <p className="font-sans text-sm sm:text-base leading-relaxed text-[#8A8F9E]">
                {description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Accordion;
