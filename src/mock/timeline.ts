import { ExperienceItem, EducationItem, TabConfig } from '@/types';

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'Full & MERN Stack Developer',
    company: 'Digitano (Private) Limited',
    period: 'August 2026 - Present',
    isCurrent: true,
    description:
      'Frontend-focused work on client web apps: responsive React and Next.js interfaces, reusable components and the performance details that are easy to skip.',
    type: 'Professional Experience',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'UI/UX', 'Modern Web'],
  },
  {
    role: 'MERN Stack Developer',
    company: 'SmW Global (Private) Limited',
    period: 'October 2025 - July 2026',
    isCurrent: false,
    description:
      "Built full-stack MERN features — REST APIs, authentication and responsive React UIs — and worked on the company's Next.js website.",
    type: 'Professional Experience',
    skills: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    role: 'React Native Intern',
    company: 'Hybrid Innovations',
    period: 'July 2025',
    isCurrent: false,
    description:
      'Built React Native components and mobile screens, and learned how design handoffs and code reviews work on a real team.',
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
      'Studying alongside work, to fill in the gaps in how I understand software and computer science.',
    badge: 'In progress',
  },
  {
    title: 'Certified Modern Web & App Development',
    institution: 'SMIT (Saylani Mass IT Training)',
    period: '2024 - 2025',
    isCurrent: false,
    description:
      'Where my web development properly started. Full-stack JavaScript, React, Node, Express and MongoDB, learned through hands-on projects.',
    badge: 'Certification',
  },
  {
    title: 'Intermediate',
    institution: 'SR. Public School & College',
    period: 'Post-Matriculation',
    score: '81%',
    isCurrent: false,
    description:
      'Completed Intermediate at SR. Public School & College with 81%.',
    badge: 'Academic',
  },
  {
    title: 'Matriculation',
    institution: 'Muslim Secondary School',
    period: '2023',
    score: '64%',
    isCurrent: false,
    description:
      'Completed Matriculation at Muslim Secondary School in 2023 with 64%.',
    badge: 'Academic',
  },
];

export const TABS: TabConfig[] = [
  { id: 'all', label: 'All' },
  { id: 'experience', label: 'Work' },
  { id: 'education', label: 'Education' },
];
