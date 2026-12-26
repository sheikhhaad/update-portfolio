import { IconType } from 'react-icons';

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

export const EASE = [0.22, 1, 0.36, 1] as const;
