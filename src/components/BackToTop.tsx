'use client';

import { FaArrowUp } from 'react-icons/fa';

export default function BackToTop() {
  const handleClick = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Back to top"
      className="group flex items-center gap-2 p-2 font-mono text-sm uppercase tracking-wider text-[#8A8F9E] transition-colors hover:text-[#D4FF24]"
    >
      <span>Back to Top</span>
      <span className="flex h-7 w-7 items-center justify-center rounded border border-white/10 bg-white/5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:border-[#D4FF24]">
        <FaArrowUp size={10} aria-hidden="true" />
      </span>
    </button>
  );
}
