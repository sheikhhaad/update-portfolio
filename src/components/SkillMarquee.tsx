'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { DEFAULT_SKILLS } from '@/mock/skills';
import type { Skill, SkillMarqueeProps } from '@/types';

const COPIES = 4;

/* ──────────────────────────────────────────────
   Skill pill
────────────────────────────────────────────── */
const SkillItem: React.FC<{ skill: Skill }> = ({ skill }) => {
  const { Icon, name, color } = skill;
  return (
    <div
      className="
        group/pill
        mr-3 md:mr-4 inline-flex shrink-0 items-center justify-center gap-2
        min-w-[100px] sm:min-w-[110px] md:min-w-[135px]
        px-3.5 py-2 sm:px-4 sm:py-2.5 md:px-5
        rounded-full border border-white/[0.08]
        bg-[#080B14]/75 backdrop-blur-md text-[#F4F5F8]
        whitespace-nowrap select-none
        transition-all duration-300
        hover:-translate-y-0.5
        hover:border-[#D4FF24]/60
        hover:bg-[#1558C9]/15
        hover:shadow-[0_0_20px_rgba(212,255,36,0.2)]
      "
    >
      <span className="inline-flex shrink-0 text-[1.1rem] md:text-[1.3rem] leading-none">
        <Icon
          className={`transition-transform duration-300 group-hover/pill:scale-125 ${color}`}
          aria-hidden
        />
      </span>
      <span className="font-mono text-[0.85rem] sm:text-[0.9rem] md:text-[1rem] font-semibold tracking-wide">
        {name}
      </span>
    </div>
  );
};

/* ──────────────────────────────────────────────
   Marquee
────────────────────────────────────────────── */
export default function SkillMarquee({
  skills = DEFAULT_SKILLS,
  speed = 36,
  className = '',
}: SkillMarqueeProps) {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  /* ═══ Three.js ambient backdrop ═══ */
  useEffect(() => {
    const canvas  = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect     = section.getBoundingClientRect();
    const isMobile = rect.width < 768;

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, rect.width / rect.height, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: isMobile ? 'low-power' : 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(rect.width, rect.height);

    /* — particles (brand colors) — */
    const COUNT     = isMobile ? 70 : 140;
    const positions = new Float32Array(COUNT * 3);
    const colors    = new Float32Array(COUNT * 3);
    const cLime = new THREE.Color(0xd4ff24);
    const cBlue = new THREE.Color(0x1558c9);

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      const c = Math.random() > 0.5 ? cLime : cBlue;
      colors[i * 3 + 0] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    /* — floating wireframe polyhedra — */
    const wireGeos = [
      new THREE.IcosahedronGeometry(0.55, 0),
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.TetrahedronGeometry(0.5, 0),
    ];
    const wireMats = [
      new THREE.MeshBasicMaterial({ color: 0xd4ff24, wireframe: true, transparent: true, opacity: 0.28 }),
      new THREE.MeshBasicMaterial({ color: 0x1558c9, wireframe: true, transparent: true, opacity: 0.32 }),
      new THREE.MeshBasicMaterial({ color: 0xd4ff24, wireframe: true, transparent: true, opacity: 0.18 }),
    ];
    const shapes = wireGeos.map((g, i) => {
      const m = new THREE.Mesh(g, wireMats[i]);
      m.position.set(-4 + i * 4, (i - 1) * 0.6, (i - 1) * 0.5);
      scene.add(m);
      return m;
    });

    /* — resize — */
    const onResize = () => {
      const r = section.getBoundingClientRect();
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
      renderer.setSize(r.width, r.height);
    };
    window.addEventListener('resize', onResize);

    /* — animate (paused when off-screen) — */
    const clock = new THREE.Clock();
    let raf = 0;
    let visible = true;

    const loop = () => {
      if (!visible) { raf = 0; return; }
      const t = clock.getElapsedTime();

      particles.rotation.y = t * 0.035;
      particles.rotation.x = Math.sin(t * 0.12) * 0.05;

      shapes.forEach((s, i) => {
        s.rotation.x = t * (0.15 + i * 0.08);
        s.rotation.y = t * (0.2  + i * 0.06);
        s.position.y = (i - 1) * 0.6 + Math.sin(t * 0.6 + i) * 0.15;
      });

      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { clock.start(); loop(); }
    });
    io.observe(section);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      wireGeos.forEach((g) => g.dispose());
      wireMats.forEach((m) => m.dispose());
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, []);

  if (!skills?.length) return null;

  const renderGroup = (hidden: boolean) => (
    <div className="flex shrink-0" aria-hidden={hidden || undefined}>
      {skills.map((skill, i) => (
        <SkillItem key={`${skill.name}-${i}`} skill={skill} />
      ))}
    </div>
  );

  return (
    <motion.section
      ref={sectionRef}
      className={`group/sm relative overflow-hidden py-7 ${className}`}
      aria-label="Technologies and frameworks"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Three.js backdrop */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />

      {/* soft edge vignette on top of canvas */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#030407] via-transparent to-[#030407]"
      />

      {/* marquee track with mask */}
      <div
        className="
          sm-wrap relative z-[2] w-full overflow-hidden
          [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]
          [-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]
        "
      >
        <div
          className="
            sm-track flex w-max
          "
          style={{
            animationName: 'sm-scroll',
            animationDuration: `${speed}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            '--shift': `-${100 / COPIES}%`,
          } as React.CSSProperties}
        >
          {Array.from({ length: COPIES }).map((_, i) => (
            <React.Fragment key={i}>{renderGroup(i !== 0)}</React.Fragment>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes sm-scroll {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(var(--shift, -25%), 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .sm-track { animation: none !important; }
          .sm-wrap  {
            overflow-x: auto;
            mask-image: none;
            -webkit-mask-image: none;
          }
          .sm-wrap::-webkit-scrollbar { height: 3px; }
          .sm-wrap::-webkit-scrollbar-thumb {
            background: rgba(212,255,36,0.4);
            border-radius: 2px;
          }
        }
      `}</style>
    </motion.section>
  );
}