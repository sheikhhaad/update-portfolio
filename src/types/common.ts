import { IconType } from 'react-icons';

export interface Social {
  url: string;
  Icon: IconType;
  label: string;
}

export interface NavLink {
  name: string;
  path: string;
}
