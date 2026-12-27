import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from 'react-icons/fa';
import {
  SiFirebase,
  SiTypescript,
  SiNextdotjs,
  SiMongodb,
} from 'react-icons/si';
import { Skill } from '@/types';

export const DEFAULT_SKILLS: Skill[] = [
  { name: 'HTML5', Icon: FaHtml5, color: 'text-orange-500' },
  { name: 'CSS3', Icon: FaCss3Alt, color: 'text-blue-500' },
  { name: 'JavaScript', Icon: FaJs, color: 'text-yellow-400' },
  { name: 'Bootstrap', Icon: FaBootstrap, color: 'text-purple-500' },
  { name: 'Firebase', Icon: SiFirebase, color: 'text-yellow-500' },
  { name: 'TypeScript', Icon: SiTypescript, color: 'text-blue-400' },
  { name: 'ReactJS', Icon: FaReact, color: 'text-cyan-400' },
  { name: 'React Native', Icon: FaReact, color: 'text-cyan-400' },
  { name: 'Next.js', Icon: SiNextdotjs, color: 'text-white' },
  { name: 'Node.js', Icon: FaNodeJs, color: 'text-green-500' },
  { name: 'Git', Icon: FaGitAlt, color: 'text-orange-400' },
  { name: 'MongoDB', Icon: SiMongodb, color: 'text-green-400' },
];

export const DEFAULT_ITEMS: string[] = [
  'Frontend Development',
  'MERN Stack Apps',
  'React Native',
  'Next.js',
  'REST APIs',
  'UI That Makes Sense',
];
