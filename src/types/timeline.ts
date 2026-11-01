export type FilterTab = 'all' | 'experience' | 'education';

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  isCurrent: boolean;
  description: string;
  type: string;
  skills: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  isCurrent: boolean;
  description: string;
  badge: string;
  score?: string;
}

export interface TabConfig {
  id: FilterTab;
  label: string;
}

export interface TimelineSectionProps {
  icon: React.ReactNode;
  title: string;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}
