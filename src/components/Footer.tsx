'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaArrowUp } from 'react-icons/fa';
import SocialBtn from '@/components/SocialBtn';
import { SOCIALS, LINKS, CONTACT_EMAIL, CONTACT_PHONE, LOCATION } from '@/mock/footer';

import type { Social, NavLink } from '@/types';

const Footer: React.FC = () => {
  const [localTime, setLocalTime] = useState<string>('PKT (UTC+5)');

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setLocalTime(timeStr);
      } catch {
        setLocalTime('PKT (UTC+5)');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 overflow-hidden border-t border-white/10 bg-[#030407] pb-28 pt-20 font-sans md:pb-12">
      {/* Subtle Electric Cobalt ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[220px] w-full max-w-4xl bg-[#1558C9] opacity-15 blur-[120px]"
      />

      <div className="container relative z-10 mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Editorial Row */}
        <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Narrative */}
          <div className="space-y-6 lg:col-span-5">
            <Link
              href="/"
              aria-label="Haad Sheikh — Home"
              className="inline-flex items-center gap-2 font-display text-3xl font-extrabold tracking-tight text-[#F4F5F8] transition-opacity hover:opacity-90"
            >
              <span>HAAD SHEIKH</span>
              <span className="font-mono text-2xl font-bold text-[#D4FF24]">.</span>
            </Link>

            <p className="max-w-md font-sans text-sm leading-relaxed text-[#8A8F9E] sm:text-base">
              Front-End &amp; MERN Stack Developer engineering high-performance web
              applications, interactive systems, and scalable digital architectures.
            </p>

            {/* Quick Contact Info */}
            <div className="space-y-3 pt-2 font-mono text-xs sm:text-sm">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-center gap-3 py-1 text-[#8A8F9E] transition-colors hover:text-[#D4FF24]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#1558C9] transition-all group-hover:border-[#D4FF24] group-hover:bg-[#D4FF24]/10 group-hover:text-[#D4FF24]">
                  <FaEnvelope size={13} aria-hidden="true" />
                </span>
                <span>{CONTACT_EMAIL}</span>
              </a>

              <a
                href={`tel:${CONTACT_PHONE.replace(/\s+/g, '')}`}
                className="group flex items-center gap-3 py-1 text-[#8A8F9E] transition-colors hover:text-[#D4FF24]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#1558C9] transition-all group-hover:border-[#D4FF24] group-hover:bg-[#D4FF24]/10 group-hover:text-[#D4FF24]">
                  <FaPhoneAlt size={13} aria-hidden="true" />
                </span>
                <span>{CONTACT_PHONE}</span>
              </a>

              <div className="flex items-center gap-3 py-1 text-[#8A8F9E]">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#1558C9]">
                  <FaMapMarkerAlt size={13} aria-hidden="true" />
                </span>
                <span>{LOCATION}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer Navigation" className="space-y-5 lg:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF24]">
              {"//"} Navigation
            </h3>
            <ul className="space-y-3">
              {(LINKS as NavLink[]).map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="inline-block py-1 font-sans text-sm text-[#8A8F9E] transition-all duration-200 hover:translate-x-1 hover:text-[#F4F5F8]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* System & Social Information */}
          <div className="space-y-6 lg:col-span-4">
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF24]">
                {"//"} System Status
              </h3>
              <div className="mt-3 space-y-2 rounded-xl border border-white/10 bg-[#080B14] p-4 font-mono text-xs text-[#8A8F9E]">
                <div className="flex items-center justify-between">
                  <span>LOCATION:</span>
                  <span className="text-[#F4F5F8]">KARACHI, PK (UTC+5)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>LOCAL TIME:</span>
                  <span className="font-bold text-[#D4FF24]">{localTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>AVAILABILITY:</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    OPEN FOR CLIENTS
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF24]">
                {"//"} Connect
              </h3>
              <div className="flex flex-wrap gap-3" aria-label="Social Profiles">
                {(SOCIALS as Social[]).map((social) => (
                  <SocialBtn
                    key={social.label}
                    path={social.url}
                    Icon={social.Icon}
                    label={social.label}
                    styling="text-[#F4F5F8] hover:text-[#D4FF24] border border-white/10 bg-white/[0.02] p-3 hover:border-[#1558C9] hover:bg-[#1558C9]/20 transition-all"
                    showTooltip={false}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="font-mono text-xs text-[#8A8F9E]">
            &copy; 2026 HAAD SHEIKH. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex items-center gap-2 p-2 font-mono text-xs uppercase tracking-wider text-[#8A8F9E] transition-colors hover:text-[#D4FF24]"
          >
            <span>Back to Top</span>
            <span className="flex h-7 w-7 items-center justify-center rounded border border-white/10 bg-white/5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:border-[#D4FF24]">
              <FaArrowUp size={10} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
