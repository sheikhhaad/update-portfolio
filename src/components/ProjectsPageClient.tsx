'use client';

import { useState, type CSSProperties, type FC } from 'react';
import LeftSec from '@/components/LeftSec';
import PortfolioCard from '@/components/PortfolioCard';
import { FILTERS, PROJECTS } from '@/mock/project';

import type { Filter, Project } from '@/types';

const ProjectsPageClient: FC = () => {
  const [filter, setFilter] = useState<Filter>('All');

  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-32 sm:px-10 lg:px-16">
        {/* ==================== HEADER & CATEGORY FILTERS ==================== */}
        <div
          className="enter-down"
          style={{ '--enter-duration': '0.6s' } as CSSProperties}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <LeftSec
              heading="// CURATED PORTFOLIO"
              title="SELECTED ARCHITECTURES"
              subheading="Production web applications, AI chatbots, real-time messaging, and high-performance digital platforms."
              withAccentBar
            />

            <div className="font-mono text-xs text-[#8A8F9E]">
              SHOWING: <span className="text-[#D4FF24] font-bold">{filteredProjects.length}</span> / {PROJECTS.length} SYSTEMS
            </div>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by technology"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`rounded-xl px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${active
                      ? 'bg-[#D4FF24] text-[#030407] shadow-[0_0_15px_rgba(212,255,36,0.35)]'
                      : 'border border-white/10 bg-[#080B14] text-[#8A8F9E] hover:border-[#1558C9] hover:text-[#F4F5F8]'
                    }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* ==================== PROJECT GRID ==================== */}
        <div
          className="enter-fade mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          style={
            {
              '--enter-duration': '0.6s',
              '--enter-delay': '200ms',
            } as CSSProperties
          }
        >
          {filteredProjects.map((project: Project, i) => (
            <div
              key={project.id}
              className="filter-card h-full min-h-[380px]"
              style={{ '--card-delay': `${Math.min(i * 35, 210)}ms` } as CSSProperties}
            >
              <PortfolioCard
                Img={project.image}
                name={project.name}
                id={project.id}
                slug={project.slug}
                link={project.link}
                category={project.category}
                problem={project.overview}
                outcome={project.description}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProjectsPageClient;
