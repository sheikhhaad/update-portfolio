import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FaqItem, SocialItem } from '@/types';

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is your current role?',
    answer:
      'I work as a full-stack developer, mainly focused on frontend, UI/UX, and clean performance-driven web apps.',
  },
  {
    question: 'How much does it cost for a high performing website?',
    answer:
      'Cost depends on features, design, and complexity. Simple sites are more affordable, while advanced custom builds cost more. I usually discuss requirements first, then share a clear estimate.',
  },
  {
    question: 'How long will the work take from start to finish?',
    answer:
      'Timelines vary by project scope. A basic site can take 1–2 weeks, while larger projects may take a month or more. After requirements, I provide a proper delivery plan.',
  },
  {
    question: 'Are you available to join as full time?',
    answer:
      'I am open to discussing full-time opportunities, depending on the role and project requirements.',
  },
];

export const SOCIALS: SocialItem[] = [
  {
    url: 'https://linkedin.com/in/sheikhhaad',
    label: 'LinkedIn',
    Icon: FaLinkedin,
    hoverClass: 'hover:bg-[#0077b5] hover:text-white',
  },
  {
    url: 'https://github.com/sheikhhaad',
    label: 'GitHub',
    Icon: FaGithub,
    hoverClass: 'hover:bg-white/20 hover:text-white',
  },
  {
    url: 'https://instagram.com/sheikhhaad_',
    label: 'Instagram',
    Icon: FaInstagram,
    hoverClass: 'hover:bg-[#E1306C] hover:text-white',
  },
  {
    url: 'https://www.facebook.com/sheikhhaad0',
    label: 'Facebook',
    Icon: FaFacebook,
    hoverClass: 'hover:bg-[#1877F2] hover:text-white',
  },
  {
    url: 'https://www.x.com/_sheikhhaad',
    label: 'X (Twitter)',
    Icon: FaXTwitter,
    hoverClass: 'hover:bg-white hover:text-black',
  },
];

export const CONTACT = {
  email: 'sheikhhaad6@gmail.com',
  phoneDisplay: '+92 3322 859107',
  phoneHref: 'tel:+923322859107',
};
