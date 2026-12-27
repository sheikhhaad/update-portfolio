// components/Hero.tsx
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

import AnimatedBtn from '@/components/Button';
import SocialBtn from '@/components/SocialBtn';
import { SOCIALS } from '@/mock/home';

const btnSecondary =
    'group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F4F5F8] transition-all duration-200 hover:border-[#1558C9] hover:bg-[#1558C9]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1558C9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]';

const enter = (delayMs = 0, duration = 0.55): CSSProperties =>
    ({
        '--enter-duration': `${duration}s`,
        '--enter-delay': `${delayMs}ms`,
    }) as CSSProperties;

export default function Hero() {
    return (
        <header className="relative z-10 mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-24 md:pt-28 lg:px-12 lg:pt-32 xl:px-16">
            {/* Plain status row — who, where, what */}
            <div
                style={enter(0, 0.45)}
                className="enter-fade mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] tracking-wide text-[#8A8F9E] sm:mb-8"
            >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4FF24]/30 bg-[#D4FF24]/10 px-3 py-1 text-[#D4FF24]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF24] motion-safe:animate-pulse" />
                    Open to new work
                </span>
                <span aria-hidden="true" className="hidden text-white/20 sm:inline">
                    /
                </span>
                <span>Karachi, Pakistan</span>
            </div>

            {/* Hero grid */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Intro */}
                <div className="lg:col-span-7">
                    <h1
                        style={enter(100)}
                        className="enter-rise text-balance font-display text-[2.35rem] font-extrabold leading-[1.07] tracking-tight text-[#F4F5F8] sm:text-5xl lg:text-6xl"
                    >
                        I build web apps that feel{' '}
                        <span className="text-gradient">
                            simple to use
                            <span className="text-[#D4FF24]">.</span>
                        </span>
                    </h1>

                    <p
                        style={enter(200)}
                        className="enter-rise text-pretty mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#8A8F9E] sm:text-lg md:text-xl"
                    >
                        I&apos;m{' '}
                        <strong className="font-semibold text-white">Haad Sheikh</strong>
                        , a full-stack developer in Karachi. I work mostly with
                        React, Next.js and React Native, and I care about the small
                        things that make a product easy to get used to.
                    </p>

                    {/* CTAs */}
                    <div
                        style={enter(300)}
                        className="enter-rise mt-7 flex flex-wrap items-center gap-3 sm:mt-8"
                    >
                        <AnimatedBtn
                            title="See my work"
                            subtitle="Browse projects"
                            href="/collection"
                        />
                        <Link href="/about" className={btnSecondary}>
                            <span>More about me</span>
                            <FaArrowRight
                                aria-hidden="true"
                                className="text-[10px] transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>

                    {/* Socials */}
                    <div
                        style={enter(400)}
                        className="enter-fade mt-7 flex flex-wrap items-center gap-3"
                    >
                        <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A8F9E]">
                            Find me online
                        </span>
                        <div className="flex gap-2.5">
                            {SOCIALS.map((social) => (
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
                    </div>
                </div>

                {/* Portrait card */}
                <div
                    style={enter(150, 0.7)}
                    className="enter-scale relative lg:col-span-5"
                >
                    <div className="relative z-10 mx-auto w-full max-w-[430px]">
                        <div className="relative rounded-[2rem] border border-white/10 bg-[#080B14]/90 p-3.5 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(21,88,201,0.22)]">
                            <div className="relative h-[400px] w-full overflow-hidden rounded-[1.5rem] bg-black/50 sm:h-[460px] lg:h-[520px]">
                                <Image
                                    src="/Images/snow.jpeg"
                                    alt="Haad Sheikh, full-stack developer based in Karachi"
                                    fill
                                    loading="eager"
                                    fetchPriority="high"
                                    sizes="(max-width: 640px) 92vw, 430px"
                                    quality={85}
                                    className="object-cover object-top scale-[1.12] transition-transform duration-700 hover:scale-[1.18]"
                                />


                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030407]/90 via-[#030407]/10 to-transparent"
                                />

                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#030407]/85 px-4 py-3 backdrop-blur-sm">
                                    <div>
                                        <p className="font-display text-sm font-bold text-[#F4F5F8]">
                                            Haad Sheikh
                                        </p>
                                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9E]">
                                            Karachi, Pakistan
                                        </p>
                                    </div>
                                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D4FF24]/25 bg-[#D4FF24]/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#D4FF24]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF24]" />
                                        Available
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
