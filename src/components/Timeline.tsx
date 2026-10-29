'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Building2,
  Sparkles,
} from 'lucide-react';
import {
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  TABS,
  TIMELINE_ICONS,
} from '@/mock/timeline';

import type {
  ExperienceItem,
  EducationItem,
  TabConfig,
  FilterTab,
} from '@/types';

const { Briefcase: BriefcaseIcon, GraduationCap: GraduationCapIcon } =
  TIMELINE_ICONS;

const TimelineDot: React.FC<{ isCurrent: boolean }> = ({ isCurrent }) => (
  <div
    className={`absolute -left-[31px] top-2 h-4 w-4 rounded-full border-4 border-[#030407] transition-transform duration-300 group-hover:scale-125 sm:-left-[39px] ${
      isCurrent
        ? 'bg-[#D4FF24] shadow-[0_0_12px_#D4FF24] ring-2 ring-[#D4FF24]/60'
        : 'bg-[#1558C9] group-hover:bg-[#D4FF24]'
    }`}
  />
);

const CardBadge: React.FC<{ label: string; isCurrent: boolean }> = ({
  label,
  isCurrent,
}) => (
  <div className="absolute right-0 top-0">
    <div
      className={`flex items-center gap-1.5 rounded-bl-xl px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
        isCurrent
          ? 'bg-[#D4FF24] text-[#030407]'
          : 'border-b border-l border-white/10 bg-white/[0.04] text-[#8A8F9E]'
      }`}
    >
      {isCurrent && <span className="h-2 w-2 animate-pulse rounded-full bg-[#030407]" />}
      {label}
    </div>
  </div>
);

const CardMeta: React.FC<{ period: string; extra?: React.ReactNode }> = ({
  period,
  extra,
}) => (
  <div className="mb-2 flex flex-wrap items-center gap-2">
    <span className="flex items-center gap-1 font-mono text-xs font-semibold tracking-wider text-[#D4FF24]">
      <Calendar className="h-3.5 w-3.5" />
      {period}
    </span>
    {extra && (
      <>
        <span className="text-xs text-[#8A8F9E]">•</span>
        {extra}
      </>
    )}
  </div>
);

const CardOrg: React.FC<{ name: string }> = ({ name }) => (
  <div className="mb-3 mt-1 flex items-center gap-1.5 text-sm font-medium text-[#8A8F9E]">
    <Building2 className="h-4 w-4 text-[#1558C9]" />
    <span className="text-[#F4F5F8]">{name}</span>
  </div>
);

const CardShell: React.FC<{
  isCurrent: boolean;
  children: React.ReactNode;
}> = ({ isCurrent, children }) => (
  <div
    className={`relative overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition-all duration-300 sm:p-7 ${
      isCurrent
        ? 'border-[#D4FF24]/40 bg-[#080B14]/90 shadow-[0_0_30px_rgba(212,255,36,0.08)]'
        : 'border-white/10 bg-[#080B14]/60 hover:border-[#1558C9]/40 hover:bg-[#080B14]/80'
    }`}
  >
    {children}
  </div>
);

const ColumnHeader: React.FC<{
  icon: React.ReactNode;
  title: string;
}> = ({ icon, title }) => (
  <div className="mb-6 flex items-center gap-3">
    <div className="rounded-xl border border-[#1558C9]/30 bg-[#1558C9]/10 p-2.5 text-[#1558C9]">
      {icon}
    </div>
    <h3 className="font-display text-xl font-bold text-[#F4F5F8]">{title}</h3>
  </div>
);

const ExperienceCard: React.FC<{ item: ExperienceItem }> = ({ item }) => (
  <div className="group relative">
    <TimelineDot isCurrent={item.isCurrent} />
    <CardShell isCurrent={item.isCurrent}>
      {item.isCurrent && <CardBadge label="Current Role" isCurrent />}
      <CardMeta
        period={item.period}
        extra={<span className="font-mono text-xs text-[#8A8F9E]">{item.type}</span>}
      />
      <h4 className="mt-1 font-display text-lg font-bold text-[#F4F5F8] sm:text-xl">
        {item.role}
      </h4>
      <CardOrg name={item.company} />
      <p className="mb-4 font-sans text-sm leading-relaxed text-[#8A8F9E]">
        {item.description}
      </p>
      {item.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 border-t border-white/5 pt-3">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#8A8F9E]"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </CardShell>
  </div>
);

const EducationCard: React.FC<{ item: EducationItem }> = ({ item }) => (
  <div className="group relative">
    <TimelineDot isCurrent={item.isCurrent} />
    <CardShell isCurrent={item.isCurrent}>
      <CardBadge label={item.badge} isCurrent={item.isCurrent} />
      <CardMeta
        period={item.period}
        extra={
          item.score ? (
            <span className="rounded border border-[#D4FF24]/30 bg-[#D4FF24]/10 px-2 py-0.5 font-mono text-xs font-semibold text-[#D4FF24]">
              Score: {item.score}
            </span>
          ) : undefined
        }
      />
      <h4 className="mt-1 font-display text-lg font-bold text-[#F4F5F8] sm:text-xl">
        {item.title}
      </h4>
      <CardOrg name={item.institution} />
      <p className="font-sans text-sm leading-relaxed text-[#8A8F9E]">
        {item.description}
      </p>
    </CardShell>
  </div>
);

interface TimelineSectionProps {
  icon: React.ReactNode;
  title: string;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}

const TimelineSection: React.FC<TimelineSectionProps> = ({
  icon,
  title,
  className = '',
  delay = 0,
  children,
}) => (
  <motion.div
    className={`space-y-6 ${className}`}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay }}
  >
    <ColumnHeader icon={icon} title={title} />
    <div className="relative space-y-8 border-l-2 border-white/10 pl-6 sm:pl-8">
      {children}
    </div>
  </motion.div>
);

const Timeline: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const showExperience = activeTab === 'all' || activeTab === 'experience';
  const showEducation = activeTab === 'all' || activeTab === 'education';

  return (
    <div className="w-full">
      {/* Header + Tabs */}
      <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF24]">
            {"//"} TRAJECTORY
          </span>
          <h2 className="mt-1 flex items-center gap-3 font-display text-2xl font-extrabold text-[#F4F5F8] sm:text-3xl">
            <span className="rounded-xl border border-[#1558C9]/30 bg-[#1558C9]/10 p-2 text-[#1558C9]">
              <Sparkles className="h-5 w-5" />
            </span>
            CAREER &amp; ACADEMIC EVOLUTION
          </h2>
          <p className="mt-1 font-sans text-sm text-[#8A8F9E]">
            Verified milestones, software engineering roles, and academic foundations.
          </p>
        </div>

        {/* Tab switcher */}
        <div
          role="tablist"
          aria-label="Filter timeline"
          className="flex items-center rounded-xl border border-white/10 bg-[#080B14] p-1 shadow-inner"
        >
          {TABS.map((tab: TabConfig) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-lg px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all sm:text-xs ${
                  active
                    ? 'bg-[#D4FF24] text-[#030407] shadow-[0_0_15px_rgba(212,255,36,0.4)]'
                    : 'text-[#8A8F9E] hover:text-[#F4F5F8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Columns */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14"
        >
          {showExperience && (
            <TimelineSection
              icon={<BriefcaseIcon className="h-5 w-5" />}
              title="Professional Experience"
              className={activeTab === 'experience' ? 'lg:col-span-2' : ''}
            >
              {EXPERIENCE_DATA.map((item: ExperienceItem) => (
                <ExperienceCard key={item.role} item={item} />
              ))}
            </TimelineSection>
          )}

          {showEducation && (
            <TimelineSection
              icon={<GraduationCapIcon className="h-5 w-5" />}
              title="Education &amp; Training"
              className={activeTab === 'education' ? 'lg:col-span-2' : ''}
              delay={0.1}
            >
              {EDUCATION_DATA.map((item: EducationItem) => (
                <EducationCard key={item.title} item={item} />
              ))}
            </TimelineSection>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Timeline;
