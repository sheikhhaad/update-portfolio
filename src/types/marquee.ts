export interface MarqueeProps {
  /** Items to scroll — default is skills list */
  items?: string[];
  /** Duration (seconds) for one full loop */
  speed?: number;
  /** Extra className on wrapper */
  className?: string;
}
