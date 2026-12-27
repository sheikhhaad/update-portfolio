import type { FC } from 'react';

const Available: FC = () => {
  return (
    <div
      role="status"
      aria-label="Available for new projects"
      className="inline-flex items-center gap-2.5 rounded-full
        border border-[#D4FF24]/30 bg-[#D4FF24]/[0.08] px-3.5 py-1.5
        font-mono text-xs font-semibold tracking-wider uppercase text-[#D4FF24]
        shadow-[0_0_15px_rgba(212,255,36,0.15)]"
    >
      {/* Pulsing beacon */}
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4FF24] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4FF24] shadow-[0_0_8px_#D4FF24]" />
      </span>

      <span>Available for new projects</span>
    </div>
  );
};

export default Available;
