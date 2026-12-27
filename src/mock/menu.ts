import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaHome,
  FaUser,
  FaEnvelope,
  FaImage,
  FaInstagram,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { MenuItem, SocialLink } from '@/types';

export const menuItems: MenuItem[] = [
  { name: 'Home', path: '/', icon: FaHome },
  { name: 'About', path: '/about', icon: FaUser },
  { name: 'Collection', path: '/collection', icon: FaImage },
  { name: 'Contact', path: '/contact', icon: FaEnvelope },
];

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/sheikhhaad', icon: FaGithub },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sheikhhaad/', icon: FaLinkedin },
  { name: 'Facebook', url: 'https://www.facebook.com/sheikhhaad0', icon: FaFacebook },
  { name: 'Instagram', url: 'https://www.instagram.com/sheikhhaad_', icon: FaInstagram },
  { name: 'X', url: 'https://www.x.com/_sheikhhaad', icon: FaXTwitter },

];
