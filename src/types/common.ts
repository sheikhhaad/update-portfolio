import { IconType } from 'react-icons';
import { ThreeElements } from '@react-three/fiber';

export interface Social {
  url: string;
  Icon: IconType;
  label: string;
}

export interface NavLink {
  name: string;
  path: string;
}

export interface SmoothScrollProps {
  children: React.ReactNode;
}

export type ParticleGroupProps = Omit<ThreeElements['points'], 'ref'>;

export const EASE = [0.22, 1, 0.36, 1] as const;
