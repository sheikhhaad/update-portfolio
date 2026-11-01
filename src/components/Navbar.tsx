'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './logo';
import { menuItems, socialLinks } from '@/mock/menu';

import type { MenuItem, SocialLink } from '@/types';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const pathname = usePathname();

  useEffect(() => {
    const detectScroll = (): void => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', detectScroll, { passive: true });
    detectScroll();
    return () => window.removeEventListener('scroll', detectScroll);
  }, []);

  return (
    <>
      {/* Top Navbar for desktop */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-0 right-0 z-50 hidden md:flex justify-center px-6"
      >
        <nav
          aria-label="Main Navigation"
          className={`flex items-center justify-between transition-all duration-300 font-sans ${
            isScrolled
              ? 'w-full max-w-4xl px-6 py-2.5 rounded-full bg-[#080B14]/85 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_20px_rgba(21,88,201,0.15)]'
              : 'w-full max-w-6xl px-6 py-3.5 rounded-2xl bg-[#080B14]/50 backdrop-blur-md border border-white/5'
          }`}
        >
          {/* Logo / Brand */}
          <Logo isScrolled={isScrolled} />

          {/* Navigation Links */}
          <div className="flex items-center gap-2 p-1 rounded-full bg-white/[0.03] border border-white/5">
            {(menuItems as MenuItem[]).map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`relative px-4 py-2 rounded-full text-sm font-mono font-medium tracking-wide uppercase transition-all duration-200 ${
                    isActive
                      ? 'text-[#030407] font-bold bg-[#D4FF24] shadow-[0_0_15px_rgba(212,255,36,0.4)]'
                      : 'text-[#8A8F9E] hover:text-[#F4F5F8] hover:bg-white/[0.04]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right Action: Verified Socials + Contact CTA */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {(socialLinks as SocialLink[]).slice(0, 3).map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#8A8F9E] transition-all duration-200 hover:border-[#1558C9] hover:bg-[#1558C9]/20 hover:text-white hover:scale-105"
                  >
                    <Icon className="text-sm" />
                  </a>
                );
              })}
            </div>

            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#1558C9] bg-[#1558C9] px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#D4FF24] hover:bg-[#D4FF24] hover:text-[#030407] hover:shadow-[0_0_20px_rgba(212,255,36,0.35)]"
            >
              <span>Hire Me</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF24] transition-colors group-hover:bg-[#030407]" />
            </Link>
          </div>
        </nav>
      </motion.header>

      {/* Bottom Floating Navigation Dock for Mobile (min 48px tap targets for 100% SEO & A11y) */}
      <motion.nav
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        aria-label="Mobile Navigation"
        className="fixed bottom-4 left-4 right-4 z-50 md:hidden rounded-2xl bg-[#080B14]/95 backdrop-blur-2xl border border-white/10 p-2 shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_25px_rgba(21,88,201,0.2)]"
      >
        <div className="flex justify-around items-center">
          {(menuItems as MenuItem[]).map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`flex flex-col items-center justify-center min-w-[60px] min-h-[48px] py-1.5 px-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-[#D4FF24] text-[#030407] font-bold shadow-[0_0_15px_rgba(212,255,36,0.4)]'
                    : 'text-[#8A8F9E] hover:text-white'
                }`}
              >
                <Icon className="text-lg" />
                <span className="text-[11px] mt-0.5 font-mono tracking-tight font-medium">
                  {link.name}
                </span>
              </Link>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
