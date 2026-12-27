import { IconType } from 'react-icons';

export interface FormData {
  name: string;
  email: string;
  message: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialItem {
  url: string;
  label: string;
  Icon: IconType;
}

export interface AccordionProps {
  /** Question / heading text */
  title: string;
  /** Body shown when expanded */
  description: string;
  /** Controlled state */
  isOpen: boolean;
  /** Toggle handler */
  onToggle: () => void;
}
