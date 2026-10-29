export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';
export type Align = 'left' | 'center' | 'right';

export interface LeftSecProps {
  /** Small uppercase eyebrow above title */
  heading?: string;
  /** Main heading text */
  title?: string;
  /** Supporting paragraph below heading */
  subheading?: string;
  /** Semantic tag for the title (default: h2) */
  as?: HeadingLevel;
  /** Text alignment (default: left) */
  align?: Align;
  /** Extra classes on outer wrapper */
  className?: string;
  /** Enable staggered entrance animation on scroll (default: false) */
  animated?: boolean;
  /** Show short accent bar under the title (default: false) */
  withAccentBar?: boolean;
}

export interface ToolGroup {
  label: string;
  items: string;
}

export interface StatItem {
  label: string;
  value: string;
  Icon?: React.ComponentType<{ size?: number; className?: string }>;
}

export interface AboutSecProps {
  /** Main heading text */
  title: string;
  /** Supporting paragraph */
  description: string;
  /** Optional small badge above title (e.g. "About Me") */
  badge?: string;
  /** Optional className override for outer wrapper */
  className?: string;
  /** Image source path */
  imageSrc?: string;
  /** Image alt text */
  imageAlt?: string;
  /** Stats items to display */
  stats?: StatItem[];
  /** Availability text */
  availability?: string;
  /** Primary CTA */
  ctaPrimary?: { label: string; href: string };
  /** Secondary CTA */
  ctaSecondary?: { label: string; href: string };
}
