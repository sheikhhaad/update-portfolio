import { Fragment, type CSSProperties, type FC } from 'react';
import { DEFAULT_ITEMS } from '@/mock/skills';
import type { MarqueeProps } from '@/types';

/** 4 copies → guaranteed seamless even if group width < viewport */
const COPIES = 4;
const SHIFT_PERCENT = -(100 / COPIES); // -25%

const Marquee: FC<MarqueeProps> = ({
  items = DEFAULT_ITEMS,
  speed = 24,
  className = '',
}) => {
  if (!items?.length) return null;

  const renderGroup = (hidden: boolean) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {items.map((item, i) => (
        <Fragment key={`${i}-${String(item)}`}>
          <span className="whitespace-nowrap px-5 font-display text-[clamp(1rem,1.8vw,1.4rem)] font-extrabold uppercase tracking-[0.12em] text-[#f4f5f8] transition-colors duration-200 hover:text-[#d4ff24]">
            {item}
          </span>
          <span
            className="shrink-0 text-[#d4ff24] opacity-85"
            aria-hidden="true"
          >
            ✦
          </span>
        </Fragment>
      ))}
    </div>
  );

  return (
    <section
      className={`reveal group relative w-full overflow-hidden border-y border-white/10 bg-[#030407] py-4 select-none ${className}`}
      aria-label="Capabilities ticker"
    >
      {/* mask on WRAP (not section) → borders stay crisp */}
      <div className="marquee-wrap relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div
          className="marquee-track flex w-max group-focus-within:[animation-play-state:paused]"
          style={{
            animationName: 'marquee-scroll',
            animationDuration: `${speed}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            '--marquee-shift': `${SHIFT_PERCENT}%`,
          } as CSSProperties}
        >
          {Array.from({ length: COPIES }).map((_, i) => (
            <Fragment key={i}>{renderGroup(i !== 0)}</Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
