import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Social, NavLink } from '@/types';

export const SOCIALS: Social[] = [
  { url: 'https://github.com/sheikhhaad', label: 'GitHub', Icon: FaGithub },
  { url: 'https://linkedin.com/in/sheikhhaad', label: 'LinkedIn', Icon: FaLinkedin },
  { url: 'https://instagram.com/sheikhhaad_', label: 'Instagram', Icon: FaInstagram },
  { url: 'https://facebook.com/sheikhhaad0', label: 'Facebook', Icon: FaFacebook },
  { url: 'https://x.com/_sheikhhaad', label: 'X', Icon: FaXTwitter },
  {
    url: 'https://www.youtube.com/@HaadSheikh-s6y',
    label: 'YouTube',
    Icon: FaYoutube,
  },
];

export const LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Collection', path: '/collection' },
  { name: 'Contact', path: '/contact' },
];

export const CONTACT_EMAIL = 'sheikhhaad6@gmail.com';
export const CONTACT_PHONE = '+92 3322 859107';
export const LOCATION = 'Karachi, Pakistan';
