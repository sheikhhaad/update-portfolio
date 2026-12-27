type Category = 'Full-Stack' | 'Frontend' | 'UI Design';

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
  /** Project category */
  category: Category;
  /** Year built */
  year: string;
}

export interface PortfolioCardProps {
  /** Project name */
  name: string;
  /** Public path or remote URL, e.g. "/Images/donationweb.png" */
  Img: string;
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
  /** Year built, shown in the card header */
  year?: string;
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
    category: string;
    year: string;
  };
  isExternal: boolean;
}
