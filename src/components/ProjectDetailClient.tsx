'use client';

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import LeftSec from "@/components/LeftSec";

interface ProjectDetailClientProps {
  project: {
    id: number;
    name: string;
    slug: string;
    overview: string;
    description: string;
    features: string[];
    techStack: string[];
    link: string;
    codeLink?: string;
    image: string;
    images?: string[];
    category: string;
    year: string;
  };
  isExternal: boolean;
}

const VIEWPORT = { once: true, margin: "-80px" } as const;
const EASE = [0.22, 1, 0.36, 1] as const;

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-xl px-6 sm:px-8 py-3.5 sm:py-4 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]";

export default function ProjectDetailClient({
  project,
  isExternal,
}: ProjectDetailClientProps) {
  const reduceMotion = useReducedMotion() ?? false;

  // Hero content fade-in (image is intentionally NOT animated — best LCP)
  const enter = (delay = 0, distance = 20) => ({
    initial: reduceMotion ? false : { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.45,
      delay: reduceMotion ? 0 : delay,
      ease: EASE,
    },
  });

  // Below-fold scroll-triggered animation
  const inView = (delay = 0, distance = 30) => ({
    initial: reduceMotion ? false : { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT,
    transition: {
      duration: reduceMotion ? 0 : 0.5,
      delay: reduceMotion ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <article className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-20 lg:py-28">
      {/* ── Header Navigation ─────────────────────────────────────── */}
      <motion.div
        {...enter(0, 12)}
        className="mb-10 sm:mb-14 flex flex-col items-center justify-between gap-3 sm:flex-row sm:items-center"
      >
        <Link
          href="/collection"
          className="inline-flex items-center gap-2 rounded font-mono text-xs font-bold uppercase tracking-wider text-[#D4FF24] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24]"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Collection</span>
        </Link>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-semibold text-[#D4FF24]">
          {project.category}
        </span>
      </motion.div>

      {/* ── Hero: Image + Content ─────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 mb-16 sm:mb-20 lg:mb-24">
        {/* Project Image — static render for fast LCP */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-[#080B14]/80 shadow-2xl aspect-[4/3] lg:aspect-auto lg:min-h-[500px]">
          <Image
            src={project.image}
            alt={`${project.name} — project preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 600px"
            quality={85}
            className="object-cover object-top"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#030407] via-[#030407]/40 to-transparent"
          />
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 p-2 font-mono text-[10px] text-[#8A8F9E] sm:bottom-4 sm:left-4 sm:right-4 sm:p-4">
            <span>ID: #{String(project.id).padStart(2, "0")}</span>
            <span className="h-1 w-1 rounded-full bg-[#D4FF24]" aria-hidden="true" />
            <span>{project.year}</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 sm:space-y-8">
          <motion.div
            {...enter(0.05)}
            className="flex flex-col gap-4 sm:gap-5"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#D4FF24]">
              <span>{'// Case Study'}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F4F5F8] leading-[1.1] text-balance">
              {project.name}
            </h1>
            <p className="font-mono text-sm font-bold uppercase tracking-wider text-[#D4FF24]">
              {project.overview}
            </p>
            <p className="font-sans text-base sm:text-lg leading-relaxed text-[#8A8F9E] whitespace-pre-line text-pretty">
              {project.description}
            </p>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            {...enter(0.15)}
            aria-label="Technologies used"
            className="flex flex-wrap gap-2"
          >
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#8A8F9E] transition-colors hover:border-[#1558C9] hover:text-[#D4FF24]"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            {...enter(0.2)}
            className="flex flex-col flex-wrap gap-3 sm:flex-row sm:gap-4"
          >
            {isExternal ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnBase} border border-[#D4FF24] bg-[#D4FF24] text-[#030407] hover:scale-[1.02] hover:bg-white`}
              >
                <span>Launch Live Project</span>
                <span aria-hidden="true">→</span>
              </a>
            ) : (
              <Link
                href={project.link}
                className={`${btnBase} border border-white/10 bg-white/[0.03] text-[#F4F5F8] hover:border-[#1558C9] hover:bg-[#1558C9]/15`}
              >
                <span>View Project</span>
                <span aria-hidden="true">→</span>
              </Link>
            )}
            {project.codeLink && (
              <a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnBase} border border-white/10 bg-white/[0.03] text-[#F4F5F8] hover:border-[#D4FF24] hover:bg-[#D4FF24]/10 hover:text-[#030407]`}
              >
                <span>View Source Code</span>
                <span aria-hidden="true">→</span>
              </a>
            )}
            <Link
              href="/contact"
              className={`${btnBase} border border-white/10 bg-white/[0.03] text-[#F4F5F8] hover:border-[#D4FF24] hover:bg-[#D4FF24]/10`}
            >
              <span>Hire Me</span>
              <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── Features ─────────────────────────────────────────────── */}
      {project.features.length > 0 && (
        <motion.section
          {...inView(0)}
          aria-labelledby="features-heading"
          className="mt-16 sm:mt-20"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            <h2
              id="features-heading"
              className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#D4FF24]"
            >
              <span>{'// Key Features'}</span>
            </h2>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-semibold text-[#D4FF24]">
              {project.features.length} Features
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {project.features.map((feature, i) => (
              <motion.div
                key={feature}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  delay: reduceMotion ? 0 : Math.min(i * 0.04, 0.3),
                  ease: EASE,
                }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-[#1558C9]/50 hover:bg-white/[0.04] sm:p-5"
              >
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#1558C9]/10">
                  <span className="text-[#D4FF24]" aria-hidden="true">
                    ✧
                  </span>
                </div>
                <p className="font-sans text-sm leading-relaxed text-[#F4F5F8]">
                  {feature}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* ── Related Work ─────────────────────────────────────────── */}
      <motion.section {...inView(0)} className="mt-20 sm:mt-24">
        <LeftSec
          heading="✧ Related Work"
          title="Explore More Projects"
          subheading="Browse other featured projects in the collection."
          withAccentBar
        />
        <Link
          href="/collection"
          className="mt-4 inline-flex items-center gap-2 rounded font-mono text-xs font-bold uppercase tracking-wider text-[#D4FF24] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24]"
        >
          <span>View All Projects</span>
          <span aria-hidden="true">→</span>
        </Link>
      </motion.section>
    </article>
  );
}