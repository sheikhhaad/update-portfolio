import { IconType } from 'react-icons';

export interface Skill {
  name: string;
  Icon: IconType;
  /** Tailwind text-color class for the icon */
  color: string;
}

export interface SkillMarqueeProps {
  /** Override default skills */
  skills?: Skill[];
  /** Seconds for one full loop (default 35) */
  speed?: number;
  /** Extra className on wrapper */
  className?: string;
}
