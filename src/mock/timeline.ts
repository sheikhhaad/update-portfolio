import {
  Briefcase,
  GraduationCap,
  Calendar,
  Building2,
  Sparkles,
} from 'lucide-react';
import { ExperienceItem, EducationItem, TabConfig } from '@/types';

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'Full & MERN Stack Developer',
    company: 'Digitano (Private) Limited',
    period: 'August 2026 - Present',
    isCurrent: true,
    description:
      'Focusing on frontend development, crafting modern, high-performance web interfaces and responsive user experiences.',
    type: 'Professional Experience',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'UI/UX', 'Modern Web'],
  },
  {
    role: 'MERN Stack Developer',
    company: 'SmW Global (Private) Limited',
    period: 'October 2025 - July 2026',
    isCurrent: false,
    description:
      'Built real-world web applications using the MERN stack. Developed responsive UIs, implemented authentication, and integrated REST APIs.',
    type: 'Professional Experience',
    skills: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    role: 'React Native Intern',
    company: 'Hybrid Innovations',
    period: 'July 2025',
    isCurrent: false,
    description:
      'Gained practical mobile app development experience building cross-platform components with React Native.',
    type: 'Internship',
    skills: ['React Native', 'Mobile UI', 'JavaScript'],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    title: 'University Studies',
    institution: 'Virtual University of Pakistan',
    period: 'October 2026 - Present',
    isCurrent: true,
    description:
      'Currently pursuing university education to support ongoing academic and technical growth.',
    badge: 'Ongoing / Current',
  },
  {
    title: 'Certified Modern Web & App Development',
    institution: 'SMIT (Saylani Mass IT Training)',
    period: '2024 - 2025',
    isCurrent: false,
    description:
      'Comprehensive professional training program where my web development journey began. Focused on modern web and application development.',
    badge: 'Professional Training',
  },
  {
    title: 'Intermediate',
    institution: 'SR. Public School & College',
    period: 'Post-Matriculation',
    score: '81%',
    isCurrent: false,
    description: 'Completed Intermediate education with high academic achievement.',
    badge: 'Academic',
  },
  {
    title: 'Matriculation',
    institution: 'Muslim Secondary School',
    period: '2023',
    score: '64%',
    isCurrent: false,
    description:
      'Completed secondary school education establishing the initial academic foundation.',
    badge: 'Academic',
  },
];

export const TABS: TabConfig[] = [
  { id: 'all', label: 'All' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
];

// Icon mappings for timeline sections (imported in Timeline.tsx)
export const TIMELINE_ICONS = {
  Briefcase,
  GraduationCap,
  Calendar,
  Building2,
  Sparkles,
};
