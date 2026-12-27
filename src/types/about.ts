export interface LeftSecProps {
  /** Small uppercase eyebrow above title */
  heading?: string;
  /** Main heading text */
  title?: string;
  /** Supporting paragraph below heading */
  subheading?: string;
  /** Text alignment (default: left) */
  align?: 'left' | 'center';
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
