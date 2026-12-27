import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FaqItem, SocialItem } from '@/types';

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What do you do right now?',
    answer:
      "I'm a full-stack developer at Digitano in Karachi. Most of my day is frontend work in React and Next.js, with MERN and React Native projects alongside it.",
  },
  {
    question: 'How much does a website cost?',
    answer:
      "It depends on scope: how many pages you need, the custom features, any integrations and how much content you already have. Tell me what you have in mind and I'll give you a clear estimate before any work starts.",
  },
  {
    question: 'How long will my project take?',
    answer:
      "That depends on scope — how many pages, how custom the features are and how quickly decisions get made. After we talk I'll share a plan with milestones and a realistic timeline so you know what to expect at each stage.",
  },
  {
    question: 'Are you open to full-time roles?',
    answer:
      "Yes — I'm happy to talk about the right full-time role, especially frontend or full-stack work with React and Next.js. Freelance and contract projects are welcome too.",
  },
];

export const SOCIALS: SocialItem[] = [
  { url: 'https://linkedin.com/in/sheikhhaad', label: 'LinkedIn', Icon: FaLinkedin },
  { url: 'https://github.com/sheikhhaad', label: 'GitHub', Icon: FaGithub },
  { url: 'https://instagram.com/sheikhhaad_', label: 'Instagram', Icon: FaInstagram },
  { url: 'https://www.facebook.com/sheikhhaad0', label: 'Facebook', Icon: FaFacebook },
  { url: 'https://www.x.com/_sheikhhaad', label: 'X (Twitter)', Icon: FaXTwitter },
];

export const CONTACT = {
  email: 'sheikhhaad6@gmail.com',
  phoneDisplay: '+92 3322 859107',
  phoneHref: 'tel:+923322859107',
};
