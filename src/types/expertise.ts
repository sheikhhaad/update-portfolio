import { IconType } from 'react-icons';

export interface Service {
  id: number;
  title: string;
  description: string;
  Icon: IconType;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
  Icon: IconType;
}
