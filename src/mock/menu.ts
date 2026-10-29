import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaHome,
  FaUser,
  FaEnvelope,
  FaImage,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { MenuItem, SocialLink, ContactInfo } from '@/types';

export const menuItems: MenuItem[] = [
  { name: 'Home', path: '/', icon: FaHome },
  { name: 'About', path: '/about', icon: FaUser },
  { name: 'Collection', path: '/collection', icon: FaImage },
  { name: 'Contact', path: '/contact', icon: FaEnvelope },
];

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/sheikhhaad',
    icon: FaGithub,
    hoverColor: 'hover:text-white',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sheikhhaad/',
    icon: FaLinkedin,
    hoverColor: 'hover:text-[#0077b5]',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/sheikhhaad0',
    icon: FaFacebook,
    hoverColor: 'hover:text-[#1877F2]',
  },
  {
    name: 'X',
    url: 'https://www.x.com/_sheikhhaad',
    icon: FaXTwitter,
    hoverColor: 'hover:text-white',
  },
];

export const contactInfo: ContactInfo = {
  email: 'sheikhhaad@example.com',
  phone: '+92 3XX XXXXXXX',
  location: 'Pakistan',
};
