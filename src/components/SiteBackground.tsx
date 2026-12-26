'use client';

import { useEffect, useRef } from 'react';

/* Deterministic starfield — one cached SVG, zero repaints */
const STARS_BG = (() => {
  let seed = 42;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">';
  for (let i = 0; i < 110; i++) {
    const x = (rand() * 1920).toFixed(1);
    const y = (rand() * 1080).toFixed(1);
    const r = (rand() * 0.9 + 0.3).toFixed(2);
    const a = (rand() * 0.55 + 0.25).toFixed(2);
    svg += `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,${a})"/>`;
  }
  svg += '</svg>';
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
})();

const CSS = `
@keyframes sb-drift-1 {
  0%, 100% { transform: translate3d(-2%, -3%, 0) scale(1); }
  50%      { transform: translate3d(4%, 2%, 0) scale(1.12); }
}
@keyframes sb-drift-2 {
  0%, 100% { transform: translate3d(3%, 2%, 0) scale(1.08); }
  50%      { transform: translate3d(-3%, -4%, 0) scale(0.96); }
}
@keyframes sb-orbit { to { transform: rotate(360deg); } }
@keyframes sb-shoot {
  0%   { transform: translate3d(0, 0, 0) rotate(-35deg); opacity: 0; }
  6%   { opacity: 1; }
  20%  { transform: translate3d(-520px, 364px, 0) rotate(-35deg); opacity: 0; }
  100% { transform: translate3d(-520px, 364px, 0) rotate(-35deg); opacity: 0; }
}
@keyframes sb-twinkle {
  0%, 100% { opacity: 0.35; }
  50%      { opacity: 1; }
}

.sb-nebula-1   { animation: sb-drift-1 32s ease-in-out infinite; }
.sb-nebula-2   { animation: sb-drift-2 38s ease-in-out infinite; }
.sb-orbit-slow { animation: sb-orbit 120s linear infinite; }
.sb-orbit-mid  { animation: sb-orbit 85s linear infinite; }
.sb-orbit-fast { animation: sb-orbit 55s linear infinite; }
.sb-shoot      { animation: sb-shoot 7s ease-out infinite; }
.sb-twinkle    { animation: sb-twinkle 4s ease-in-out infinite; }

.sb-cursor { display: none; }
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .sb-cursor { display: block; }
}
@media (prefers-reduced-motion: reduce) {
  .sb-nebula-1, .sb-nebula-2, .sb-orbit-slow, .sb-orbit-mid, .sb-orbit-fast,
  .sb-shoot, .sb-twinkle { animation: none; }
}
`;

export default function SiteBackground() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (reduce.matches || !fine.matches) return;

    let raf = 0;
    let px = window.innerWidth / 2;
    let py = window.innerHeight / 2;
    let sx = px, sy = py;

    const apply = () => {
      raf = 0;
      sx += (px - sx) * 0.16;
      sy += (py - sy) * 0.16;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${(sx - 320).toFixed(1)}px, ${(sy - 320).toFixed(1)}px, 0)`;
      }
      if (fieldRef.current) {
        const nx = px / window.innerWidth - 0.5;
        const ny = py / window.innerHeight - 0.5;
        fieldRef.current.style.transform = `translate3d(${(nx * -24).toFixed(1)}px, ${(ny * -24).toFixed(1)}px, 0)`;
      }

      if (Math.abs(px - sx) > 0.4 || Math.abs(py - sy) > 0.4) schedule();
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const onMove = (e: MouseEvent) => { px = e.clientX; py = e.clientY; schedule(); };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05030F]"
      >
        {/* Deep space base tint */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 30% 20%, rgba(88,28,135,0.35) 0%, transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(8,145,178,0.28) 0%, transparent 55%)',
          }}
        />

        {/* Nebula 1 — purple */}
        <div
          className="sb-nebula-1 absolute -left-[20%] -top-[25%] h-[95vh] w-[95vh] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(139,92,246,0.18) 22%, rgba(139,92,246,0.06) 45%, transparent 70%)',
            willChange: 'transform',
          }}
        />

        {/* Nebula 2 — cyan */}
        <div
          className="sb-nebula-2 absolute -bottom-[25%] -right-[20%] h-[100vh] w-[100vh] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(34,211,238,0.4) 0%, rgba(34,211,238,0.16) 22%, rgba(34,211,238,0.05) 45%, transparent 70%)',
            willChange: 'transform',
          }}
        />

        {/* Starfield (one cached SVG, parallax with cursor) */}
        <div
          ref={fieldRef}
          className="absolute inset-[-30px]"
          style={{
            backgroundImage: STARS_BG,
            backgroundSize: '100% 100%',
            opacity: 0.9,
            willChange: 'transform',
          }}
        />

        {/* Twinkling bright stars */}
        <div className="sb-twinkle absolute left-[18%] top-[22%] h-1 w-1 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.9)]" />
        <div
          className="sb-twinkle absolute right-[24%] top-[40%] h-1 w-1 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.9)]"
          style={{ animationDelay: '1.5s' }}
        />
        <div
          className="sb-twinkle absolute left-[30%] bottom-[26%] h-1 w-1 rounded-full bg-[#A78BFA] shadow-[0_0_12px_3px_rgba(167,139,250,0.9)]"
          style={{ animationDelay: '2.8s' }}
        />
        <div
          className="sb-twinkle absolute right-[18%] bottom-[18%] h-1 w-1 rounded-full bg-[#22D3EE] shadow-[0_0_12px_3px_rgba(34,211,238,0.9)]"
          style={{ animationDelay: '0.7s' }}
        />

        {/* Orbital rings + planets */}
        <div className="sb-orbit-slow absolute inset-0 m-auto h-[72vh] w-[72vh] rounded-full border border-white/[0.06]">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
            <div className="h-2 w-2 rounded-full bg-[#A78BFA] shadow-[0_0_16px_4px_rgba(167,139,250,0.9)]" />
          </div>
        </div>
        <div className="sb-orbit-mid absolute inset-0 m-auto h-[52vh] w-[52vh] rounded-full border border-white/[0.05]">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
            <div className="h-1.5 w-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_12px_3px_rgba(34,211,238,0.9)]" />
          </div>
        </div>
        <div className="sb-orbit-fast absolute inset-0 m-auto h-[36vh] w-[36vh] rounded-full border border-white/[0.07]">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
            <div className="h-1 w-1 rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.9)]" />
          </div>
        </div>

        {/* Shooting stars */}
        <div className="sb-shoot absolute right-[10%] top-[8%] h-[1.5px] w-40 bg-gradient-to-r from-white via-white/80 to-transparent shadow-[0_0_10px_2px_rgba(255,255,255,0.7)]" />
        <div
          className="sb-shoot absolute right-[35%] top-[2%] h-[1.5px] w-32 bg-gradient-to-r from-white via-white/80 to-transparent shadow-[0_0_10px_2px_rgba(255,255,255,0.7)]"
          style={{ animationDelay: '3.5s' }}
        />

        {/* Cursor glow (fine pointers) */}
        <div
          ref={cursorRef}
          className="sb-cursor absolute left-0 top-0 h-[640px] w-[640px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.14) 0%, rgba(139,92,246,0.14) 25%, rgba(34,211,238,0.07) 50%, transparent 70%)',
            willChange: 'transform',
          }}
        />

        {/* Grain */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.055,
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27200%27 height=%27200%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n%27/%3E%3C/svg%3E")',
            backgroundSize: '200px 200px',
          }}
        />

        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)]" />
      </div>
    </>
  );
}