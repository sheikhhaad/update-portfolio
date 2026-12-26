'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Single primary 3D experience: lime particle field + cobalt wireframe sphere
 * behind the hero portrait card. Lazy-loaded by Hero only on capable desktops.
 *
 * Performance:
 * - raw Three.js (no R3F/Drei in the bundle)
 * - caps DPR at 1.5, fewer particles, low-power GPU hint
 * - renders at ~30fps
 * - pauses when scrolled off-screen or when the tab is hidden
 */
const MAX_DPR = 1.5;
const PARTICLE_COUNT = 180;
const FRAME_INTERVAL = 1000 / 30;

export default function HeroThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    // Bail out for reduced-motion users & small mobiles (saves GPU)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return;

    const width = el.clientWidth || 1;
    const height = el.clientHeight || 1;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.z = 6;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = 'block h-full w-full';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    el.appendChild(renderer.domElement);

    // ── Particle field ──────────────────────────────────────
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pointsMat = new THREE.PointsMaterial({
      color: 0xd4ff24,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    // ── Wireframe icosphere ─────────────────────────────────
    const sphereGeo = new THREE.IcosahedronGeometry(2.2, 1);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x1558c9,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);

    // ── Animate: ~30fps, paused offscreen / hidden tab ──────
    let raf = 0;
    let onScreen = true;
    let visible = !document.hidden;
    let prev = performance.now();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const delta = Math.min(now - prev, 100);
      if (delta < FRAME_INTERVAL) return;
      prev = now;
      const step = delta / 16.6667;

      points.rotation.y += 0.0009 * step;
      points.rotation.x += 0.0004 * step;
      sphere.rotation.y += 0.0018 * step;
      sphere.rotation.x += 0.0009 * step;
      renderer.render(scene, camera);
    };

    const start = () => {
      if (raf || !onScreen || !visible) return;
      prev = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onVis = () => {
      visible = !document.hidden;
      if (visible) start();
      else stop();
    };
    document.addEventListener('visibilitychange', onVis);

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) start();
        else stop();
      },
      { threshold: 0.01 },
    );
    io.observe(el);

    // ── Resize ──────────────────────────────────────────────
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
      renderer.setSize(w, h, false);
    });
    ro.observe(el);

    start();

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVis);
      io.disconnect();
      ro.disconnect();
      pointsGeo.dispose();
      pointsMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(circle_at_center,black_45%,transparent_75%)]"
    />
  );
}
