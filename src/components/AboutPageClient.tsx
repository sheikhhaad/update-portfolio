import type { CSSProperties, FC } from 'react';
import Image from 'next/image';
import { FaFileAlt, FaMapMarkerAlt, FaGraduationCap, FaBriefcase } from 'react-icons/fa';

import ContactSec from '@/components/ContactSec';
import Timeline from '@/components/Timeline';
import { TOOLS } from '@/mock/about';

import type { ToolGroup } from '@/types';

const ToolRow: FC<{ group: ToolGroup }> = ({ group }) => (
  <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-[#080B14] p-4 transition-all duration-200 hover:border-[#1558C9] hover:bg-[#080B14]/90 sm:flex-row sm:items-center sm:gap-6">
    <span className="w-28 font-mono text-xs font-bold tracking-widest text-[#D4FF24] uppercase">
      {group.label}
    </span>
    <span className="flex-1 font-sans text-sm text-[#8A8F9E] sm:text-right">
      {group.items}
    </span>
  </div>
);

const AboutPageClient: FC = () => {
  return (
    <>
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-10 lg:px-16">
        {/* ==================== INTRO GRID ==================== */}
        <div
          className="enter-rise grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
          style={{ '--enter-duration': '0.7s' } as CSSProperties}
        >
          {/* Story Column */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4FF24]/30 bg-[#D4FF24]/[0.08] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF24]">
                <span className="h-2 w-2 rounded-full bg-[#D4FF24] motion-safe:animate-pulse" />
                Hi, I&apos;m Haad
              </div>
              <h1 className="font-display text-2xl font-extrabold leading-tight text-[#F4F5F8] sm:text-3xl md:text-4xl lg:text-5xl">
                I turn messy ideas into{' '}
                <span className="text-gradient">
                  clean, working web apps
                  <span className="text-[#D4FF24]">.</span>
                </span>
              </h1>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#080B14] p-3">
                <FaBriefcase className="shrink-0 text-[#1558C9]" />
                <div>
                  <span className="block text-[10px] text-[#8A8F9E]">CURRENTLY</span>
                  <span className="font-bold text-white">Full-stack at Digitano</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#080B14] p-3">
                <FaGraduationCap className="shrink-0 text-[#D4FF24]" />
                <div>
                  <span className="block text-[10px] text-[#8A8F9E]">TRAINED AT</span>
                  <span className="font-bold text-white">SMIT, 2024–2025</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#080B14] p-3">
                <FaMapMarkerAlt className="shrink-0 text-[#1558C9]" />
                <div>
                  <span className="block text-[10px] text-[#8A8F9E]">BASED IN</span>
                  <span className="font-bold text-white">Karachi, PK</span>
                </div>
              </div>
            </div>

            {/* Story */}
            <div className="space-y-6 font-sans text-base leading-relaxed text-[#8A8F9E] sm:text-lg lg:text-xl">
              <p>
                I got into web development in 2024 through SMIT&apos;s{' '}
                <span className="font-medium text-[#D4FF24]">
                  Certified Modern Web &amp; App Development
                </span>{' '}
                programme. It gave me a structured start — JavaScript, React,
                Node, Express and MongoDB — and most of what I know now came
                from building small projects and breaking them.
              </p>

              <p>
                Before that, I finished Matriculation at{' '}
                <strong className="font-semibold text-white">Muslim Secondary School</strong>{' '}
                in 2023 (64%) and Intermediate at{' '}
                <strong className="font-semibold text-white">SR. Public School &amp; College</strong>{' '}
                with 81%. I&apos;m now studying at the{' '}
                <strong className="font-semibold text-white">Virtual University of Pakistan</strong>{' '}
                alongside work, mostly to fill in the gaps that real projects
                keep exposing.
              </p>

              <p>
                In July 2025 I joined{' '}
                <strong className="font-semibold text-white">Hybrid Innovations</strong> as a
                React Native intern, working on mobile screens and components.
                From October 2025 to July 2026 I was a{' '}
                <span className="font-medium text-[#D4FF24]">MERN Stack Developer</span> at{' '}
                <strong className="font-semibold text-white">SmW Global (Private) Limited</strong>,
                where I built REST APIs, worked on authentication and responsive
                React interfaces, and helped with the company&apos;s Next.js
                website.
              </p>

              <p>
                Since August 2026 I&apos;ve been a{' '}
                <span className="font-medium text-[#D4FF24]">Full &amp; MERN Stack Developer</span>{' '}
                at{' '}
                <strong className="font-semibold text-white">Digitano (Private) Limited</strong>.
                Most of my day is frontend work in React, Next.js and Tailwind:
                turning designs and rough requirements into pages that hold up
                on real devices. I don&apos;t know everything, and I&apos;d rather
                say that than pretend otherwise.
              </p>
            </div>
          </div>

          {/* Right Column: Portrait + Tools */}
          <div className="space-y-10 lg:sticky lg:top-28 lg:col-span-5">
            {/* Portrait card */}
            <div className="relative mx-auto w-full max-w-[420px] rounded-3xl border border-white/10 bg-[#080B14]/95 p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_25px_rgba(21,88,201,0.2)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0">
              <div className="relative h-[440px] w-full overflow-hidden rounded-2xl bg-black">
                <Image
                  src="/Images/mypic-4.png"
                  alt="Haad Sheikh, full-stack developer in Karachi"
                  fill
                  sizes="(min-width: 1024px) 420px, 90vw"
                  preload
                  className="object-cover object-top"
                />

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#030407]/95 px-3.5 py-3 backdrop-blur-sm">
                  <div>
                    <p className="font-display text-sm font-bold text-[#F4F5F8]">
                      Haad Sheikh
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9E]">
                      Karachi, Pakistan
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#D4FF24]/30 bg-[#D4FF24]/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#D4FF24]">
                    Building since 2024
                  </span>
                </div>
              </div>
            </div>

            {/* Tools */}
            <div className="space-y-4">
              <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#F4F5F8]">
                    Tools I reach for
                  </h2>
                  <p className="mt-1 font-sans text-sm text-[#8A8F9E]">
                    Grouped loosely, not a scorecard.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {TOOLS.map((group) => (
                  <ToolRow key={group.label} group={group} />
                ))}
              </div>

              {/* Resume */}
              <div className="flex justify-center pt-4">
                <a
                  href="https://drive.google.com/file/d/1lshpZf8SA6-ojToOMcwBI_WSnjPYsv2T/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#1558C9] bg-[#1558C9] px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:border-[#D4FF24] hover:bg-[#D4FF24] hover:text-[#030407] hover:shadow-[0_0_20px_rgba(212,255,36,0.35)]"
                >
                  <FaFileAlt className="text-sm" aria-hidden="true" />
                  <span>Download my resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== TIMELINE ==================== */}
        <div className="reveal mt-28 border-t border-white/10 pt-16">
          <Timeline />
        </div>
      </div>

      {/* ==================== CONTACT BANNER ==================== */}
      <div className="reveal relative z-10 mx-auto max-w-7xl px-6 pb-16 sm:px-10 lg:px-16">
        <ContactSec />
      </div>
    </>
  );
};

export default AboutPageClient;
