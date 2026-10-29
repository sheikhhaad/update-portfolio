import { IconType } from 'react-icons';

export interface MenuItem {
  name: string;
  path: string;
  icon: IconType;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: IconType;
  hoverColor: string;
}
