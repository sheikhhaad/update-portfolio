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
  hoverClass: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  location?: string;
}

export interface AccordionProps {
  /** Question / heading text */
  title: string;
  /** Body shown when expanded */
  description: string;
  /** Optional leading icon */
  icon?: React.ReactNode;
  /** Controlled state */
  isOpen: boolean;
  /** Toggle handler */
  onToggle: () => void;
  /** Extra classes on outer wrapper */
  className?: string;
}
