export type Category =
  | 'React'
  | 'Next.js'
  | 'Full-Stack'
  | 'AI / Frontend'
  | 'Web'
  | 'Frontend'
  | 'UI Design';

export type Filter = 'All' | Category;

export interface Project {
  id: number;
  name: string;
  /** SEO-friendly slug, e.g. "donation-web" */
  slug: string;
  /** Short one-line overview */
  overview: string;
  /** Detailed project description */
  description: string;
  /** Key features list */
  features: string[];
  /** Technology stack used */
  techStack: string[];
  /** Live demo URL */
  link: string;
  /** Source code URL */
  codeLink?: string;
  /** Main preview image path */
  image: string;
  /** Additional gallery images (optional) */
  images?: string[];
  /** Project category */
  category: Category;
  /** Year built */
  year: string;
  /** Short problem statement (used in card hover overlay) */
  problem?: string;
  /** Short outcome statement (used in card hover overlay) */
  outcome?: string;
  /** Tailwind grid span classes, e.g. "md:col-span-2 md:row-span-2" */
  spanClass?: string;
}

export interface PortfolioCardProps {
  /** Project name (also used for mock URL bar) */
  name: string;
  /** Public path or remote URL, e.g. "/images/donationweb.png" */
  Img: string;
  /** Project id — used to build default detail href */
  id: number;
  /** SEO-friendly slug, e.g. "donation-web" */
  slug: string;
  /** External link URL */
  link: string;
  /** Badge text (default: "Web App") */
  category?: string;
  /** Shown in hover overlay */
  problem?: string;
  /** Shown in hover overlay */
  outcome?: string;
  /** Override default navigation target (`/projects/detailpage/{id}`) */
  href?: string;
  /** If true, opens in new tab with proper rel */
  external?: boolean;
  /** Extra classes on outer wrapper */
  className?: string;
}

export interface ProjectDetailClientProps {
  project: {
    id: number;
    name: string;
    slug: string;
    overview: string;
    description: string;
    features: string[];
    techStack: string[];
    link: string;
    codeLink?: string;
    image: string;
    images?: string[];
    category: string;
    year: string;
  };
  isExternal: boolean;
}
