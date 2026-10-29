// components/Hero.tsx
'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import gsap from 'gsap';

import AnimatedBtn from '@/components/Button';
import SocialBtn from '@/components/SocialBtn';
import { SOCIALS } from '@/mock/home';

import type { Social } from '@/types';

// Three.js only loads client-side, never on server
const HeroThreeBackground = dynamic(
    () => import("./HeroThree"),
    { ssr: false },
);

const EASE = [0.22, 1, 0.36, 1] as const;

const btnSecondary =
    'group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F4F5F8] transition-all duration-200 hover:border-[#1558C9] hover:bg-[#1558C9]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1558C9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]';

export default function Hero() {
    const reduce = useReducedMotion() ?? false;
    const scanRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    // ── GSAP: repeating scan-line sweep over the image ────────
    useEffect(() => {
        if (reduce || !scanRef.current) return;
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.4 });
        tl.fromTo(
            scanRef.current,
            { yPercent: -120, opacity: 0 },
            { yPercent: 120, opacity: 1, duration: 1.8, ease: 'power2.inOut' },
        ).to(scanRef.current, { opacity: 0, duration: 0.5 });
        return () => {
            tl.kill();
        };
    }, [reduce]);

    // ── GSAP: gentle floating loop on the card ────────────────
    useEffect(() => {
        if (reduce || !cardRef.current) return;
        const tween = gsap.to(cardRef.current, {
            y: -8,
            duration: 3,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });
        return () => {
            tween.kill();
        };
    }, [reduce]);

    return (
        <header className="relative z-10 mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-24 md:pt-28 lg:px-12 lg:pt-32 xl:px-16">
            {/* ── Status bar ─────────────────────────────────────────── */}
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider sm:mb-8 sm:gap-2.5 sm:text-[11px]"
            >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4FF24]/30 bg-[#D4FF24]/10 px-2.5 py-1 text-[#D4FF24]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF24] motion-safe:animate-pulse" />
                    SYS_ONLINE // 2026
                </span>
                <span className="text-[#8A8F9E]" aria-hidden="true">
                    •
                </span>
                <span className="text-[#8A8F9E]">FRONT-END DEVELOPER @ DIGITANO</span>
                <span className="hidden text-[#8A8F9E] sm:inline" aria-hidden="true">
                    •
                </span>
                <span className="hidden text-[#8A8F9E] sm:inline">KARACHI, PK</span>
            </motion.div>

            {/* ── Hero grid ──────────────────────────────────────────── */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Narrative */}
                <div className="lg:col-span-7">
                    <motion.h1
                        className="text-balance font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#F4F5F8] sm:text-4xl md:text-5xl lg:text-6xl"
                        initial={reduce ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: reduce ? 0 : 0.55,
                            delay: reduce ? 0 : 0.1,
                            ease: EASE,
                        }}
                    >
                        ENGINEERING MOBILE SOLUTIONS &amp;{' '}
                        <span className="text-gradient">
                            ENTERPRISE WEB PLATFORMS
                            <span className="text-[#D4FF24]">.</span>
                        </span>
                    </motion.h1>

                    <motion.p
                        className="text-pretty mt-5 max-w-2xl font-sans text-sm leading-relaxed text-[#8A8F9E] sm:text-base md:text-lg"
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: reduce ? 0 : 0.55,
                            delay: reduce ? 0 : 0.2,
                            ease: EASE,
                        }}
                    >
                        <strong className="font-semibold text-white">Haad Sheikh</strong> —
                        Front-End &amp; MERN Stack Developer transforming complex technical
                        architectures into high-speed, intuitive, and conversion-focused
                        digital experiences.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8"
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: reduce ? 0 : 0.55,
                            delay: reduce ? 0 : 0.3,
                            ease: EASE,
                        }}
                    >
                        <AnimatedBtn
                            title="Explore Work"
                            subtitle="View Collection"
                            href="/collection"
                        />
                        <Link href="/about" className={btnSecondary}>
                            <span>Know Me Better</span>
                            <FaArrowRight
                                aria-hidden="true"
                                className="text-[10px] transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </Link>
                    </motion.div>

                    {/* Socials */}
                    <motion.div
                        className="mt-7 flex items-center gap-3"
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            duration: reduce ? 0 : 0.55,
                            delay: reduce ? 0 : 0.4,
                            ease: EASE,
                        }}
                    >
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#8A8F9E] sm:text-[11px]">
                            CONNECT {'//'}
                        </span>
                        <div className="flex gap-2.5">
                            {(SOCIALS as Social[]).map((social) => (
                                <SocialBtn
                                    key={social.url}
                                    path={social.url}
                                    Icon={social.Icon}
                                    label={social.label}
                                    styling="border border-white/10 bg-white/[0.02] text-[#8A8F9E] hover:text-[#D4FF24] hover:border-[#D4FF24]"
                                    size={16}
                                />
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* ── Hero visual card ─────────────────────────────────── */}
                <motion.div
                    className="relative lg:col-span-5"
                    initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        duration: reduce ? 0 : 0.7,
                        delay: reduce ? 0 : 0.15,
                        ease: EASE,
                    }}
                >
                    {/* Three.js backdrop — sits BEHIND the card, no pointer events */}
                    <div className="absolute inset-0 -z-0 flex items-center justify-center">
                        <HeroThreeBackground />
                    </div>

                    {/* The card */}
                    <div ref={cardRef} className="relative z-10 mx-auto w-full max-w-[430px]">
                        <div className="relative rounded-[2rem] border border-white/10 bg-[#080B14]/80 p-4 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(21,88,201,0.25)] backdrop-blur-2xl">
                            {/* Corner crosshairs */}
                            <span aria-hidden="true" className="pointer-events-none absolute -left-1.5 -top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#D4FF24]" />
                            <span aria-hidden="true" className="pointer-events-none absolute -right-1.5 -top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[#1558C9]" />
                            <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#1558C9]" />
                            <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#D4FF24]" />

                            {/* Photo viewport — bigger + more rounded */}
                            <div className="relative h-[400px] w-full overflow-hidden rounded-[1.6rem] bg-black/40 sm:h-[460px] lg:h-[520px]">
                                <Image
                                    src="/Images/Mypic2.png"
                                    alt="Haad Sheikh — Creative Developer"
                                    fill
                                    priority
                                    sizes="(max-width: 640px) 92vw, 430px"
                                    quality={90}
                                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.04]"
                                />

                                {/* GSAP scan-line sweep */}
                                <div
                                    ref={scanRef}
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-0 bg-gradient-to-b from-transparent via-[#D4FF24]/25 to-transparent"
                                />

                                {/* Subtle inner vignette */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030407]/60 via-transparent to-transparent"
                                />

                                {/* HUD header */}
                                <div className="absolute left-3 right-3 top-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#030407]/80 px-2.5 py-1.5 backdrop-blur-md">
                                    <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-[#D4FF24]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF24] motion-safe:animate-pulse" />
                                        <span>ID: HAAD SHEIKH</span>
                                    </div>
                                    <span className="font-mono text-[8px] uppercase tracking-widest text-[#8A8F9E]">
                                        VERIFIED
                                    </span>
                                </div>

                                {/* HUD footer — minimal status pill */}
                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#030407]/90 px-3 py-2 backdrop-blur-md">
                                    <span className="font-display text-xs font-bold text-[#F4F5F8]">
                                        Front-End &amp; MERN
                                    </span>
                                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#D4FF24]">
                                        <FaCheckCircle className="text-[9px]" aria-hidden="true" />
                                        ACTIVE
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </header>
    );
}