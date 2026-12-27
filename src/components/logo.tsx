import type { FC } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import type { LogoProps } from '@/types';

const Logo: FC<LogoProps> = ({ isScrolled }) => {
  return (
    <Link
      href="/"
      aria-label="Haad Sheikh — Home"
      className="group flex shrink-0 items-center gap-3 no-underline outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407] rounded-lg"
    >
      {/* Avatar with Futuristic Frame */}
      <div className="relative">
        <div className="relative h-9 w-9 overflow-hidden rounded-full border border-white/20 transition-all duration-300 group-hover:border-[#D4FF24] group-hover:shadow-[0_0_12px_rgba(212,255,36,0.5)]">
          <Image
            src="/Images/mypic.webp"
            alt="Haad Sheikh"
            width={36}
            height={36}
            loading="eager"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        {/* Active status pulse */}
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#030407] bg-[#D4FF24] shadow-[0_0_8px_#D4FF24]"
        />
      </div>

      {/* Brand Monogram & Name */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 font-display font-extrabold tracking-tight">
          <span className="whitespace-nowrap text-base text-[#F4F5F8] transition-colors group-hover:text-white sm:text-lg">
            {isScrolled ? 'HAAD' : 'HAAD SHEIKH'}
          </span>
          <span className="font-mono text-sm font-bold text-[#D4FF24]">.</span>
        </div>

      </div>
    </Link>
  );
};

export default Logo;
