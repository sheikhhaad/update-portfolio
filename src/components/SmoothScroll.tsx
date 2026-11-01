"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";
import type { SmoothScrollProps } from "@/types";

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    // Respect users who prefer reduced motion — no smoothing, no extra loop
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      // Let GSAP drive the RAF loop so ScrollTrigger never desyncs
      autoRaf: false,
    });

    // Keep ScrollTrigger perfectly in lockstep with Lenis' virtual scroll
    lenis.on("scroll", ScrollTrigger.update);

    // One shared RAF — GSAP's ticker (ms) → Lenis.raf (needs ms, ticker gives sec)
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth in-page anchor navigation (#section)
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector<HTMLElement>(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.4 });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduce]);

  return <>{children}</>;
}