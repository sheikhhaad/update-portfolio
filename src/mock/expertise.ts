import {
  FiCode,
  FiLayout,
  FiDatabase,
  FiSearch,
  FiPenTool,
  FiTool,
  FiSend,
} from 'react-icons/fi';
import { Service, ProcessStep } from '@/types';

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Web App Development',
    description:
      'Focusing on extreme scalability and ironclad security. I build full-stack architecture that grows with your business needs.',
    Icon: FiCode,
  },
  {
    id: 2,
    title: 'UI/UX Implementation',
    description:
      'Turning Figma designs into pixel-perfect, interactive code. Every animation and micro-interaction is carefully crafted.',
    Icon: FiLayout,
  },
  {
    id: 3,
    title: 'API Architecture',
    description:
      "Building robust, RESTful and GraphQL backends that don't break. Optimized for fast data delivery and seamless front-end integration.",
    Icon: FiDatabase,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discovery',
    description:
      'Understanding your goals, target audience, and technical requirements.',
    Icon: FiSearch,
  },
  {
    num: '02',
    title: 'Design',
    description:
      'Creating wireframes, UI/UX mockups, and planning the system architecture.',
    Icon: FiPenTool,
  },
  {
    num: '03',
    title: 'Development',
    description:
      'Writing clean, scalable code in rapid iteration cycles with constant feedback.',
    Icon: FiTool,
  },
  {
    num: '04',
    title: 'Deployment',
    description:
      'Rigorous testing, optimization, and finally launching the product globally.',
    Icon: FiSend,
  },
];
