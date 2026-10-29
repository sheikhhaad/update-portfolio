import { IconType } from 'react-icons';

export interface SocialBtnProps {
  /** Destination URL */
  path: string;
  /** react-icons component (e.g. FaGithub) */
  Icon: IconType;
  /** Accessible label + tooltip text (e.g. "GitHub") */
  label: string;
  /** Extra Tailwind classes — pass sizing/color here */
  styling?: string;
  /** Icon pixel size. Omit to inherit from CSS (responsive-friendly). */
  size?: number | string;
  /** Show tooltip on hover (default: true) */
  showTooltip?: boolean;
  /** Rotate degrees on hover (default: 10) */
  hoverRotate?: number;
}
