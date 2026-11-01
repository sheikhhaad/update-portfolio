'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import AnimatedBtn from './Button';
import LeftSec from '@/components/LeftSec';
import { SERVICES, PROCESS_STEPS } from '@/mock/expertise';

import type { Service, ProcessStep } from '@/types';

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const { Icon } = service;
  return (
    <motion.div
      variants={cardItem}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className="
        group relative flex flex-col justify-between rounded-2xl
        border border-white/10 bg-[#080B14]/80 p-8 backdrop-blur-xl
        transition-all duration-300
        hover:border-[#1558C9] hover:shadow-[0_10px_30px_rgba(0,0,0,0.7),0_0_25px_rgba(21,88,201,0.25)]
      "
    >
      {/* Corner indicator */}
      <span
        aria-hidden="true"
        className="absolute right-4 top-4 font-mono text-[10px] text-[#8A8F9E] opacity-40 group-hover:opacity-100 group-hover:text-[#D4FF24] transition-all"
      >
        [0{service.id}]
      </span>

      <div>
        <div
          className="
            mb-6 flex h-14 w-14 items-center justify-center rounded-xl
            border border-white/10 bg-white/[0.03] text-[#1558C9]
            transition-all duration-300
            group-hover:border-[#D4FF24] group-hover:bg-[#D4FF24]/10 group-hover:text-[#D4FF24] group-hover:scale-105
          "
        >
          <Icon
            aria-hidden="true"
            className="text-2xl transition-transform duration-300 group-hover:rotate-6"
          />
        </div>
        <h3 className="mb-3 font-display text-xl sm:text-2xl font-bold text-[#F4F5F8] group-hover:text-white">
          {service.title}
        </h3>
        <p className="font-sans text-base leading-relaxed text-[#8A8F9E]">
          {service.description}
        </p>
      </div>

      <div className="mt-8 flex items-center gap-2 border-t border-white/5 pt-4 font-mono text-xs text-[#8A8F9E] group-hover:text-[#F4F5F8] transition-colors">
        <span className="h-1.5 w-1.5 rounded-full bg-[#1558C9] group-hover:bg-[#D4FF24] transition-colors" />
        <span>PRODUCTION READY</span>
      </div>
    </motion.div>
  );
};

const ProcessCard: React.FC<{ step: ProcessStep }> = ({ step }) => {
  const { Icon } = step;
  return (
    <motion.div
      variants={cardItem}
      className="relative flex flex-col items-center text-center"
    >
      <div
        className="
          group relative mb-6 flex h-20 w-20 items-center justify-center
          rounded-2xl border border-white/10 bg-[#080B14] text-2xl text-[#1558C9]
          shadow-lg backdrop-blur-xl
          transition-all duration-300 hover:border-[#D4FF24] hover:text-[#D4FF24] hover:scale-105
        "
      >
        <Icon aria-hidden="true" />
        <span
          className="
            absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center
            rounded-lg border border-black bg-[#D4FF24]
            font-mono text-xs font-bold text-[#030407] shadow-md
          "
        >
          {step.num}
        </span>
      </div>
      <h3 className="mb-2 font-display text-sm sm:text-base font-bold uppercase tracking-wider text-[#F4F5F8]">
        {step.title}
      </h3>
      <p className="max-w-[220px] font-sans text-sm sm:text-base text-[#8A8F9E] leading-relaxed">
        {step.description}
      </p>
    </motion.div>
  );
};

const ExpertiseSec: React.FC = () => {
  return (
    <section className="relative w-full py-12 md:py-20">
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <LeftSec
            align="center"
            heading="// VALUE ADDITION"
            title="ENGINEERING CAPABILITIES"
            subheading="Delivering resilient, ultra-scalable digital products engineered with modern architectural paradigms."
            withAccentBar
          />
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        {/* Process Section */}
        <motion.div
          className="mt-28"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-16 text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF24]">
              {"//"} METHODOLOGY
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#F4F5F8] sm:text-4xl">
              SYSTEMATIC EXECUTION
            </h2>
            <div
              aria-hidden="true"
              className="mx-auto mt-4 h-0.5 w-16 rounded-full bg-gradient-to-r from-transparent via-[#D4FF24] to-transparent"
            />
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {/* Connector Line (Desktop) */}
            <div
              aria-hidden="true"
              className="absolute left-[12%] right-[12%] top-[40px] -z-10 hidden h-[1px] bg-gradient-to-r from-[#1558C9]/40 via-[#D4FF24]/40 to-[#1558C9]/40 lg:block"
            />

            {PROCESS_STEPS.map((step) => (
              <ProcessCard key={step.num} step={step} />
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <AnimatedBtn title="Initiate Project" subtitle="Let's build" href="/contact" />
        </motion.div>
      </div>
    </section>
  );
};

export default ExpertiseSec;
