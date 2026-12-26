import { Fragment, type CSSProperties, type FC } from 'react';
import { DEFAULT_SKILLS } from '@/mock/skills';
import type { Skill, SkillMarqueeProps } from '@/types';

const COPIES = 4;

/* ──────────────────────────────────────────────
   Skill pill
────────────────────────────────────────────── */
const SkillItem: FC<{ skill: Skill }> = ({ skill }) => {
  const { Icon, name, color } = skill;
  return (
    <div
      className="
        group/pill
        mr-3 md:mr-4 inline-flex shrink-0 items-center justify-center gap-2
        min-w-[100px] sm:min-w-[110px] md:min-w-[135px]
        px-3.5 py-2 sm:px-4 sm:py-2.5 md:px-5
        rounded-full border border-white/[0.08]
        bg-[#080B14]/85 text-[#F4F5F8]
        whitespace-nowrap select-none
        transition-all duration-300
        hover:-translate-y-0.5
        hover:border-[#D4FF24]/60
        hover:bg-[#1558C9]/15
        hover:shadow-[0_0_20px_rgba(212,255,36,0.2)]
      "
    >
      <span className="inline-flex shrink-0 text-[1.1rem] md:text-[1.3rem] leading-none">
        <Icon
          className={`transition-transform duration-300 group-hover/pill:scale-125 ${color}`}
          aria-hidden
        />
      </span>
      <span className="font-mono text-[0.85rem] sm:text-[0.9rem] md:text-[1rem] font-semibold tracking-wide">
        {name}
      </span>
    </div>
  );
};

/* ──────────────────────────────────────────────
   Marquee (CSS marquee + CSS ambient backdrop)
────────────────────────────────────────────── */
export default function SkillMarquee({
  skills = DEFAULT_SKILLS,
  speed = 36,
  className = '',
}: SkillMarqueeProps) {
  if (!skills?.length) return null;

  const renderGroup = (hidden: boolean) => (
    <div className="flex shrink-0" aria-hidden={hidden || undefined}>
      {skills.map((skill, i) => (
        <SkillItem key={`${skill.name}-${i}`} skill={skill} />
      ))}
    </div>
  );

  return (
    <section
      className={`group/sm reveal relative overflow-hidden py-7 ${className}`}
      aria-label="Technologies and frameworks"
    >
      {/* Lightweight CSS ambient backdrop (replaces the extra WebGL scene) */}
      <div aria-hidden="true" className="skills-ambient pointer-events-none absolute inset-0 z-0" />

      {/* Faint drifting wireframe accents */}
      <span
        aria-hidden="true"
        className="skill-shape pointer-events-none absolute left-[14%] top-[22%] hidden h-7 w-7 rotate-12 border border-[#D4FF24]/25 sm:block"
        style={{ animationDelay: '-3s', animationDuration: '16s' }}
      />
      <span
        aria-hidden="true"
        className="skill-shape pointer-events-none absolute left-[52%] top-[58%] hidden h-9 w-9 border border-[#1558C9]/35 sm:block"
        style={{ animationDelay: '-8s', animationDuration: '19s' }}
      />
      <span
        aria-hidden="true"
        className="skill-shape pointer-events-none absolute left-[83%] top-[30%] hidden h-6 w-6 rotate-45 border border-[#D4FF24]/20 sm:block"
        style={{ animationDelay: '-11s', animationDuration: '14s' }}
      />

      {/* soft edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#030407] via-transparent to-[#030407]"
      />

      {/* marquee track with mask */}
      <div
        className="
          sm-wrap relative z-[2] w-full overflow-hidden
          [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]
          [-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]
        "
      >
        <div
          className="sm-track flex w-max"
          style={{
            animationName: 'sm-scroll',
            animationDuration: `${speed}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            '--shift': `-${100 / COPIES}%`,
          } as CSSProperties}
        >
          {Array.from({ length: COPIES }).map((_, i) => (
            <Fragment key={i}>{renderGroup(i !== 0)}</Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
