'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaFileAlt, FaMapMarkerAlt, FaGraduationCap, FaBriefcase } from 'react-icons/fa';

import ContactSec from '@/components/ContactSec';
import Timeline from '@/components/Timeline';
import { TOOLS } from '@/mock/about';

import type { ToolGroup } from '@/types';

const ToolRow: React.FC<{ group: ToolGroup }> = ({ group }) => (
  <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-[#080B14] p-4 transition-all duration-200 hover:border-[#1558C9] hover:bg-[#080B14]/90 sm:flex-row sm:items-center sm:gap-6">
    <span className="w-28 font-mono text-xs font-bold tracking-widest text-[#D4FF24] uppercase">
      {group.label}
    </span>
    <span className="flex-1 font-sans text-sm text-[#8A8F9E] sm:text-right">
      {group.items}
    </span>
  </div>
);

const AboutPageClient: React.FC = () => {
  return (
    <>
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-10 lg:px-16">
        {/* ==================== HERO / NARRATIVE GRID ==================== */}
        <motion.div
          className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Narrative Column */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4FF24]/30 bg-[#D4FF24]/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF24]">
                <span className="h-2 w-2 rounded-full bg-[#D4FF24] animate-pulse" />
                {"//"} PROFESSIONAL PROFILE
              </div>
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-[#F4F5F8]">
                BUILDING MODERN WEB EXPERIENCES WITH{' '}
                <span className="text-gradient">
                  PURPOSE &amp; PRECISION
                  <span className="text-[#D4FF24]">.</span>
                </span>
              </h1>
            </div>

            {/* Quick Bio Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl border border-white/10 bg-[#080B14] flex items-center gap-2.5">
                <FaBriefcase className="text-[#1558C9]" />
                <div>
                  <span className="text-[#8A8F9E] block text-[10px]">CURRENT ROLE</span>
                  <span className="text-white font-bold">Dev @ Digitano</span>
                </div>
              </div>

              <div className="p-3 rounded-xl border border-white/10 bg-[#080B14] flex items-center gap-2.5">
                <FaGraduationCap className="text-[#D4FF24]" />
                <div>
                  <span className="text-[#8A8F9E] block text-[10px]">TRAINING</span>
                  <span className="text-white font-bold">SMIT Certified</span>
                </div>
              </div>

              <div className="p-3 rounded-xl border border-white/10 bg-[#080B14] flex items-center gap-2.5">
                <FaMapMarkerAlt className="text-[#1558C9]" />
                <div>
                  <span className="text-[#8A8F9E] block text-[10px]">LOCATION</span>
                  <span className="text-white font-bold">Karachi, PK</span>
                </div>
              </div>
            </div>

            {/* Detailed Career Narrative */}
            <div className="space-y-6 font-sans text-base sm:text-lg leading-relaxed text-[#8A8F9E] lg:text-xl">
              <p>
                My professional software engineering journey started in{' '}
                <strong className="text-white font-semibold">2024</strong> when I enrolled in the intensive{' '}
                <span className="text-[#D4FF24] font-medium">
                  Certified Modern Web &amp; App Development
                </span>{' '}
                program at{' '}
                <strong className="text-white font-semibold">SMIT (Saylani Mass IT Training)</strong>. That rigorous curriculum established my deep grounding in component-driven architecture, full-stack JavaScript, asynchronous state handling, and clean software engineering principles.
              </p>

              <p>
                My academic foundation began with Matriculation from{' '}
                <strong className="text-white font-semibold">Muslim Secondary School</strong> (2023, 64%), followed by Intermediate from{' '}
                <strong className="text-white font-semibold">SR. Public School &amp; College</strong> with 81% distinction. To continually deepen my theoretical and practical computer science knowledge, I am currently pursuing university studies at the{' '}
                <strong className="text-white font-semibold">Virtual University of Pakistan</strong>.
              </p>

              <p>
                In July 2025, I joined <strong className="text-white font-semibold">Hybrid Innovations</strong> as a{' '}
                <span className="text-white font-medium">React Native Intern</span>, engineering modular mobile interfaces. From October 2025 through July 2026, I worked as a{' '}
                <span className="text-[#D4FF24] font-medium">MERN Stack Developer</span> at{' '}
                <strong className="text-white font-semibold">SmW Global (Private) Limited</strong>, developing end-to-end production web platforms with React.js, Next.js, Node.js, Express.js, MongoDB, and secure RESTful services.
              </p>

              <p>
                Since August 2026, I work as a{' '}
                <span className="text-[#D4FF24] font-medium">Full & MERN Stack Developer</span> at{' '}
                <strong className="text-white font-semibold">Digitano (Private) Limited</strong>, where I focus on architecting responsive, ultra-clean, high-performance web products that deliver measurable business results.
              </p>
            </div>
          </div>

          {/* Right Column: Sheikh Haad Portrait + Technical Arsenal */}
          <div className="space-y-10 lg:col-span-5 lg:sticky lg:top-28">
            {/* Photographic HUD Showcase */}
            <motion.div
              className="relative mx-auto w-full max-w-[420px] rounded-3xl border border-white/10 bg-[#080B14]/90 p-3.5 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_25px_rgba(21,88,201,0.2)]"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              {/* Corner crosshairs */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -left-1 h-3 w-3 border-t-2 border-l-2 border-[#D4FF24]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -right-1 h-3 w-3 border-t-2 border-r-2 border-[#1558C9]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 -left-1 h-3 w-3 border-b-2 border-l-2 border-[#1558C9]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 -right-1 h-3 w-3 border-b-2 border-r-2 border-[#D4FF24]"
              />

              <div className="relative h-[440px] w-full overflow-hidden rounded-2xl bg-black">
                <Image
                  src="/Images/mypic-4.png"
                  alt="Haad Sheikh — Full & MERN Stack Developer"
                  fill
                  sizes="(min-width: 1024px) 420px, 90vw"
                  priority
                  className="object-cover object-top"
                />

                {/* HUD Overlay details */}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/10 bg-[#030407]/90 p-3.5 backdrop-blur-md">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#8A8F9E]">HAAD SHEIKH // 2026</span>
                    <span className="text-[#D4FF24] font-bold">DIGITANO DEVELOPER</span>
                  </div>
                  <div className="mt-1 font-mono text-[9px] text-[#8A8F9E]">
                    COORDINATES: 24.8607° N, 67.0011° E (KARACHI)
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Technical Arsenal & Tools */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h2 className="font-display text-xl font-bold text-[#F4F5F8]">
                  TECHNICAL ARSENAL
                </h2>
                <span className="font-mono text-xs text-[#D4FF24]">04 DOMAINS</span>
              </div>

              <div className="space-y-3">
                {TOOLS.map((group) => (
                  <ToolRow key={group.label} group={group} />
                ))}
              </div>

              {/* Resume Download CTA */}
              <div className="pt-4 flex justify-center">
                <a
                  href="https://drive.google.com/file/d/1lshpZf8SA6-ojToOMcwBI_WSnjPYsv2T/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#1558C9] bg-[#1558C9] px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:border-[#D4FF24] hover:bg-[#D4FF24] hover:text-[#030407] hover:shadow-[0_0_20px_rgba(212,255,36,0.35)]"
                >
                  <FaFileAlt className="text-sm" />
                  <span>Download Verified Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ==================== COMPREHENSIVE TIMELINE ==================== */}
        <motion.div
          className="mt-28 border-t border-white/10 pt-16"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >
          <Timeline />
        </motion.div>
      </div>

      {/* ==================== CONTACT BANNER ==================== */}
      <motion.div
        className="relative z-10 px-6 pb-16 sm:px-10 lg:px-16 max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <ContactSec />
      </motion.div>
    </>
  );
};

export default AboutPageClient;