// components/Hero.tsx
'use client';

import { useEffect, useState, type ComponentType, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';

import AnimatedBtn from '@/components/Button';
import SocialBtn from '@/components/SocialBtn';
import { SOCIALS } from '@/mock/home';

import type { Social } from '@/types';

const btnSecondary =
    'group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F4F5F8] transition-all duration-200 hover:border-[#1558C9] hover:bg-[#1558C9]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1558C9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030407]';

type ConnectionLike = { saveData?: boolean; effectiveType?: string };

const enter = (delayMs = 0, duration = 0.55): CSSProperties =>
    ({
        '--enter-duration': `${duration}s`,
        '--enter-delay': `${delayMs}ms`,
    }) as CSSProperties;

function supportsWebGL(): boolean {
    try {
        const probe = document.createElement('canvas');
        const gl = (probe.getContext('webgl2') ||
            probe.getContext('webgl')) as WebGLRenderingContext | null;
        if (!gl) return false;
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return true;
    } catch {
        return false;
    }
}

export default function Hero() {
    const [Scene, setScene] = useState<ComponentType | null>(null);

    // Lazy-load the single Three.js hero scene only when it is worth it:
    // desktop viewport, no reduced-motion / data-saver, WebGL available, idle.
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.innerWidth < 768) return;

        const connection = (
            navigator as Navigator & { connection?: ConnectionLike }
        ).connection;
        if (
            connection?.saveData ||
            (connection?.effectiveType && connection.effectiveType.includes('2g'))
        ) {
            return;
        }
        if (!supportsWebGL()) return;

        let cancelled = false;
        const load = () => {
            import('./HeroThree')
                .then((mod) => {
                    if (!cancelled) setScene(() => mod.default);
                })
                .catch(() => {
                    /* keep CSS fallback */
                });
        };

        let idleId: number | undefined;
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        if (typeof window.requestIdleCallback === 'function') {
            idleId = window.requestIdleCallback(load, { timeout: 1800 });
        } else {
            timeoutId = setTimeout(load, 350);
        }

        return () => {
            cancelled = true;
            if (idleId !== undefined) window.cancelIdleCallback(idleId);
            if (timeoutId !== undefined) clearTimeout(timeoutId);
        };
    }, []);

    return (
        <header className="relative z-10 mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-24 md:pt-28 lg:px-12 lg:pt-32 xl:px-16">
            {/* Status bar */}
            <div
                style={enter(0, 0.45)}
                className="enter-down mb-6 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider sm:mb-8 sm:gap-2.5 sm:text-[11px]"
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
            </div>

            {/* Hero grid */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Narrative */}
                <div className="lg:col-span-7">
                    <h1
                        style={enter(100)}
                        className="enter-rise text-balance font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#F4F5F8] sm:text-4xl md:text-5xl lg:text-6xl"
                    >
                        ENGINEERING MOBILE SOLUTIONS &amp;{' '}
                        <span className="text-gradient">
                            ENTERPRISE WEB PLATFORMS
                            <span className="text-[#D4FF24]">.</span>
                        </span>
                    </h1>

                    <p
                        style={enter(200)}
                        className="enter-rise text-pretty mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#8A8F9E] sm:text-lg md:text-xl"
                    >
                        <strong className="font-semibold text-white">Haad Sheikh</strong> —
                        Full &amp; MERN Stack Developer transforming complex technical
                        architectures into high-speed, intuitive, and conversion-focused
                        digital experiences.
                    </p>

                    {/* CTAs */}
                    <div
                        style={enter(300)}
                        className="enter-rise mt-7 flex flex-wrap items-center gap-3 sm:mt-8"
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
                    </div>

                    {/* Socials */}
                    <div
                        style={enter(400)}
                        className="enter-fade mt-7 flex items-center gap-3"
                    >
                        <span className="font-mono text-sm uppercase tracking-widest text-[#8A8F9E] md:text-[11px]">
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
                    </div>
                </div>

                {/* Hero visual card */}
                <div
                    style={enter(150, 0.7)}
                    className="enter-scale relative lg:col-span-5"
                >
                    {/* Single lazy Three.js backdrop (CSS fallback until/if loaded) */}
                    <div className="absolute inset-0 -z-0 flex items-center justify-center">
                        {Scene ? (
                            <Scene />
                        ) : (
                            <div
                                aria-hidden="true"
                                className="hero-three-fallback pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(circle_at_center,black_45%,transparent_75%)]"
                            />
                        )}
                    </div>

                    {/* The card */}
                    <div className="hero-float relative z-10 mx-auto w-full max-w-[430px]">
                        <div className="relative rounded-[2rem] border border-white/10 bg-[#080B14]/90 p-4 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(21,88,201,0.25)]">
                            {/* Corner crosshairs */}
                            <span aria-hidden="true" className="pointer-events-none absolute -left-1.5 -top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#D4FF24]" />
                            <span aria-hidden="true" className="pointer-events-none absolute -right-1.5 -top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[#1558C9]" />
                            <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#1558C9]" />
                            <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#D4FF24]" />

                            {/* Photo viewport */}
                            <div className="relative h-[400px] w-full overflow-hidden rounded-[1.6rem] bg-black/40 sm:h-[460px] lg:h-[520px]">
                                <Image
                                    src="/Images/Mypic2.png"
                                    alt="Haad Sheikh — Creative Developer"
                                    fill
                                    loading="eager"
                                    fetchPriority="high"
                                    sizes="(max-width: 640px) 92vw, 430px"
                                    quality={85}
                                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.04]"
                                />

                                {/* CSS scan-line sweep */}
                                <div
                                    aria-hidden="true"
                                    className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-transparent via-[#D4FF24]/25 to-transparent"
                                />

                                {/* Subtle inner vignette */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030407]/60 via-transparent to-transparent"
                                />

                                {/* HUD header */}
                                <div className="absolute left-3 right-3 top-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#030407]/90 px-2.5 py-1.5">
                                    <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-[#D4FF24]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF24] motion-safe:animate-pulse" />
                                        <span>ID: HAAD SHEIKH</span>
                                    </div>
                                    <span className="font-mono text-[8px] uppercase tracking-widest text-[#8A8F9E]">
                                        VERIFIED
                                    </span>
                                </div>

                                {/* HUD footer — minimal status pill */}
                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#030407]/90 px-3 py-2">
                                    <span className="font-display text-xs font-bold text-[#F4F5F8]">
                                        Full &amp; MERN Stack
                                    </span>
                                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#D4FF24]">
                                        <FaCheckCircle className="text-[9px]" aria-hidden="true" />
                                        ACTIVE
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
