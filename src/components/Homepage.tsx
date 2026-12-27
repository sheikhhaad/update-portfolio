import type { FC, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa';

import AboutSec from '@/components/AboutSec';
import Marquee from '@/components/Marquee';
import SkillMarquee from '@/components/SkillMarquee';
import ContactSec from '@/components/ContactSec';
import Timeline from '@/components/Timeline';
import ExpertiseSec from '@/components/Expertese';
import Hero from './Hero';
import { PROJECTS } from '@/mock/project';

const btnSecondary =
  'inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#F4F5F8] transition-all duration-200 hover:border-[#1558C9] hover:bg-[#1558C9]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1558C9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]';

const btnPrimary =
  'inline-flex items-center gap-2 rounded-xl border border-[#D4FF24] bg-[#D4FF24] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#030407] transition-all duration-200 hover:border-white hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]';

const Container: FC<{
  children: ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div
    className={`relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16 ${className}`}
  >
    {children}
  </div>
);

const FEATURED = PROJECTS.find((project) => project.slug === 'donation-web') ?? PROJECTS[0];
const FEATURED_BLURB = FEATURED.description.split('\n\n')[0];

const Homepage: FC = () => {
  return (
    <>
      <Hero />

      <div>
        {/* ==================== CAPABILITIES MARQUEE ==================== */}
        <div className="relative z-10 mt-20">
          <Marquee />
        </div>

        {/* ==================== ABOUT SUMMARY ==================== */}
        <div className="reveal">
          <Container className="py-16">
            <AboutSec
              badge="A little about me"
              title="I build web and mobile apps that feel simple to use."
              description="I'm Haad Sheikh, a full-stack developer in Karachi. I started at SMIT in 2024, worked on mobile apps at Hybrid Innovations, built MERN products at SmW Global, and now work on frontend at Digitano. Most days you'll find me turning a messy requirement into a clean interface — and trying not to over-engineer it."
            />
          </Container>
        </div>

        {/* ==================== FEATURED PROJECT ==================== */}
        <div className="reveal">
          <Container className="py-12">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF24]">
                  Featured project
                </span>
                <h2 className="mt-1 text-balance font-display text-2xl font-extrabold text-[#F4F5F8] sm:text-3xl md:text-4xl">
                  One I&apos;m especially proud of
                </h2>
              </div>
              <Link
                href="/collection"
                className="hidden items-center gap-2 rounded font-mono text-xs font-bold uppercase tracking-wider text-[#D4FF24] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24] sm:inline-flex"
              >
                <span>All projects</span>
                <FaArrowRight size={11} aria-hidden="true" />
              </Link>
            </div>

            <div className="relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#080B14]/95 shadow-2xl md:flex-row">
              {/* Content */}
              <div className="flex flex-col justify-between gap-6 p-5 sm:p-7 md:w-1/2 md:p-8 lg:p-10">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#D4FF24]">
                    <span>{FEATURED.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{FEATURED.year}</span>
                  </div>

                  <h3 className="text-balance mb-3 font-display text-xl font-extrabold text-[#F4F5F8] sm:text-2xl md:text-3xl">
                    {FEATURED.name}
                  </h3>

                  <p className="text-pretty mb-6 font-sans text-base leading-relaxed text-[#8A8F9E] sm:text-lg">
                    {FEATURED_BLURB}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {FEATURED.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#8A8F9E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={FEATURED.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btnPrimary}
                  >
                    <span>Open live site</span>
                    <FaExternalLinkAlt size={11} aria-hidden="true" />
                  </a>
                  <Link href="/collection" className={btnSecondary}>
                    <span>See all projects</span>
                  </Link>
                </div>
              </div>

              {/* Image */}
              <div className="relative min-h-[240px] overflow-hidden border-t border-white/10 bg-black/60 sm:min-h-[320px] md:min-h-[400px] md:w-1/2 md:border-l md:border-t-0">
                <Image
                  src={FEATURED.image}
                  alt={`${FEATURED.name} project preview`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={85}
                  className="object-cover object-top transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            </div>
          </Container>
        </div>

        {/* ==================== SERVICES & EXPERTISE ==================== */}
        <div className="reveal">
          <Container className="py-12">
            <ExpertiseSec />
          </Container>
        </div>

        {/* ==================== TIMELINE ==================== */}
        <div className="reveal">
          <Container className="py-12">
            <Timeline />
          </Container>
        </div>

        {/* ==================== SKILLS MARQUEE ==================== */}
        <div className="relative z-10 my-12 border-y border-white/10 bg-[#030407]">
          <SkillMarquee />
        </div>

        {/* ==================== CONTACT ==================== */}
        <div className="reveal">
          <Container className="py-16">
            <ContactSec />
          </Container>
        </div>
      </div>
    </>
  );
};

export default Homepage;
