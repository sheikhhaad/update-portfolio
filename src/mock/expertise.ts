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
    title: 'Web apps',
    description:
      'Full-stack apps built with React, Next.js, Node and MongoDB. I focus on the parts people actually notice: fast pages, clear flows and APIs that stay predictable as the product grows.',
    Icon: FiCode,
  },
  {
    id: 2,
    title: 'Frontend & UI',
    description:
      'Turning designs into responsive, accessible interfaces. I care about spacing, loading and empty states, and the small interactions that make a product feel finished.',
    Icon: FiLayout,
  },
  {
    id: 3,
    title: 'APIs & backends',
    description:
      'REST APIs, authentication and data models that are easy to work with. Built with Node.js, Express and MongoDB — and kept simple enough that the next developer can follow along.',
    Icon: FiDatabase,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'We talk',
    description:
      "You tell me what you're building, who it's for and what's already decided. I ask questions and take notes.",
    Icon: FiSearch,
  },
  {
    num: '02',
    title: 'We plan',
    description:
      'I map out the pages, data and flow, then come back with a clear scope, timeline and price.',
    Icon: FiPenTool,
  },
  {
    num: '03',
    title: 'I build',
    description:
      'You see working versions early. We review them together and adjust before small issues turn into big ones.',
    Icon: FiTool,
  },
  {
    num: '04',
    title: 'Handover',
    description:
      "I test, tidy up and deploy, then walk you through the code so your team isn't left guessing.",
    Icon: FiSend,
  },
];
