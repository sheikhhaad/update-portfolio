'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaCheckCircle, FaExternalLinkAlt } from 'react-icons/fa';

import AboutSec from '@/components/AboutSec';
import Marquee from '@/components/Marquee';
import SocialBtn from '@/components/SocialBtn';
import AnimatedBtn from '@/components/Button';
import SkillMarquee from '@/components/SkillMarquee';
import ContactSec from '@/components/ContactSec';
import Timeline from '@/components/Timeline';
import ExpertiseSec from '@/components/Expertese';
import { SOCIALS } from '@/mock/home';

import type { Social } from '@/types';
import Hero from './Hero';

const EASE = [0.22, 1, 0.36, 1] as const;

const btnSecondary =
  'inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#F4F5F8] transition-all duration-200 hover:border-[#1558C9] hover:bg-[#1558C9]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1558C9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]';

const btnPrimary =
  'inline-flex items-center gap-2 rounded-xl border border-[#D4FF24] bg-[#D4FF24] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#030407] transition-all duration-200 hover:border-white hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]';

const FadeSection: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const reduce = useReducedMotion() ?? false;
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};

const Container: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div
    className={`relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16 ${className}`}
  >
    {children}
  </div>
);

const Homepage: React.FC = () => {
  const reduce = useReducedMotion() ?? false;

  return (
    <>

      <Hero />

      <main>
        {/* ==================== CAPABILITIES MARQUEE ==================== */}
        <div className="relative z-10 mt-20">
          <Marquee />
        </div>

        {/* ==================== ABOUT SUMMARY ==================== */}
        <FadeSection>
          <Container className="py-16">
            <AboutSec
              badge="BIOGRAPHY // SHEIKH HAAD"
              title="ENGINEERING DIGITAL PRODUCTS WITH PRECISION, PERFORMANCE & PURPOSE"
              description="I am Haad Sheikh, a Front-End & MERN Stack Developer based in Karachi, Pakistan. Since 2024, my web engineering path began at SMIT (Saylani Mass IT Training), followed by hands-on engineering as a React Native Intern at Hybrid Innovations, MERN Developer at SmW Global, and currently Front-End Developer at Digitano. I specialize in turning complex logic into polished, responsive, and robust digital platforms."
            />
          </Container>
        </FadeSection>

        {/* ==================== FEATURED CASE STUDY ==================== */}
        <FadeSection>
          <Container className="py-12">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF24]">
                  {'//'} SPOTLIGHT
                </span>
                <h2 className="text-balance mt-1 font-display text-2xl font-extrabold text-[#F4F5F8] sm:text-3xl md:text-4xl">
                  FEATURED ARCHITECTURE
                </h2>
              </div>
              <Link
                href="/collection"
                className="hidden items-center gap-2 rounded font-mono text-xs font-bold uppercase tracking-wider text-[#D4FF24] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24] sm:inline-flex"
              >
                <span>View All Projects</span>
                <FaArrowRight size={11} aria-hidden="true" />
              </Link>
            </div>

            <div className="relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#080B14]/85 shadow-2xl backdrop-blur-2xl md:flex-row">
              {/* Content */}
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:w-1/2 md:p-10 lg:p-12">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#D4FF24]">
                    <span>FULL-STACK MERN SYSTEM</span>
                    <span aria-hidden="true">•</span>
                    <span>2025</span>
                  </div>

                  <h3 className="text-balance mb-3 font-display text-2xl font-extrabold text-[#F4F5F8] sm:text-3xl md:text-4xl">
                    Donation Web Platform
                  </h3>

                  <p className="text-pretty mb-6 font-sans text-sm leading-relaxed text-[#8A8F9E] sm:text-base">
                    A highly available, transparent platform transforming
                    charitable contribution processing. Built with real-time
                    analytics, secure donor tracking, and high-conversion
                    responsive interfaces.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#8A8F9E]"
                        >
                          {tech}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://lifthumanity.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btnPrimary}
                  >
                    <span>Launch Live Platform</span>
                    <FaExternalLinkAlt size={11} aria-hidden="true" />
                  </a>
                  <Link href="/collection" className={btnSecondary}>
                    <span>More Case Studies</span>
                  </Link>
                </div>
              </div>

              {/* Image */}
              <div className="relative min-h-[280px] overflow-hidden border-t border-white/10 bg-black/60 sm:min-h-[360px] md:min-h-[440px] md:w-1/2 md:border-l md:border-t-0">
                <Image
                  src="/Images/donationweb.png"
                  alt="Donation Web Platform preview"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={85}
                  className="object-cover object-top transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            </div>
          </Container>
        </FadeSection>

        {/* ==================== SERVICES & EXPERTISE ==================== */}
        <FadeSection>
          <Container className="py-12">
            <ExpertiseSec />
          </Container>
        </FadeSection>

        {/* ==================== TIMELINE ==================== */}
        <FadeSection>
          <Container className="py-12">
            <Timeline />
          </Container>
        </FadeSection>

        {/* ==================== SKILLS MARQUEE ==================== */}
        <div className="relative z-10 my-12 border-y border-white/10 bg-[#030407]">
          <SkillMarquee />
        </div>

        {/* ==================== CONTACT ==================== */}
        <FadeSection>
          <Container className="py-16">
            <ContactSec />
          </Container>
        </FadeSection>
      </main>
    </>
  );
};

export default Homepage;