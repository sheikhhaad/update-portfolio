import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from 'react-icons/fa';
import { Social } from '@/types';

export const SOCIALS: Social[] = [
  { url: 'https://github.com/sheikhhaad', Icon: FaGithub, label: 'GitHub' },
  {
    url: 'https://www.linkedin.com/in/sheikhhaad/',
    Icon: FaLinkedin,
    label: 'LinkedIn',
  },
  { url: 'https://instagram.com/sheikhhaad_', Icon: FaInstagram, label: 'Instagram' },
  { url: 'https://www.facebook.com/sheikhhaad0', Icon: FaFacebook, label: 'Facebook' },
];
