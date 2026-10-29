'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { ThreeElements } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const COBALT_COUNT = 1400;
const LIME_COUNT = 160;
const RADIUS = 1.6;

function generateShellPositions(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = radius * Math.cbrt(0.2 + 0.8 * Math.random());

    const i3 = i * 3;
    positions[i3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = r * Math.cos(phi);
  }
  return positions;
}

type ParticleGroupProps = Omit<ThreeElements['points'], 'ref'>;

function FuturisticConstellation(props: ParticleGroupProps) {
  const cobaltRef = useRef<THREE.Points>(null);
  const limeRef = useRef<THREE.Points>(null);
  const mouseGroup = useRef<THREE.Group>(null);

  const cobaltPositions = useMemo(
    () => generateShellPositions(COBALT_COUNT, RADIUS),
    []
  );

  const limePositions = useMemo(
    () => generateShellPositions(LIME_COUNT, RADIUS * 1.15),
    []
  );

  useFrame((state, delta) => {
    if (cobaltRef.current) {
      cobaltRef.current.rotation.x += delta * 0.03;
      cobaltRef.current.rotation.y += delta * 0.04;
    }
    if (limeRef.current) {
      limeRef.current.rotation.x -= delta * 0.04;
      limeRef.current.rotation.y += delta * 0.06;
    }

    if (mouseGroup.current) {
      const targetX = state.pointer.y * 0.12;
      const targetY = state.pointer.x * 0.12;
      mouseGroup.current.rotation.x = THREE.MathUtils.lerp(
        mouseGroup.current.rotation.x,
        targetX,
        delta * 2.5
      );
      mouseGroup.current.rotation.y = THREE.MathUtils.lerp(
        mouseGroup.current.rotation.y,
        targetY,
        delta * 2.5
      );
    }
  });

  return (
    <group ref={mouseGroup}>
      <Points
        ref={cobaltRef}
        positions={cobaltPositions}
        stride={3}
        frustumCulled={false}
        {...props}
      >
        <PointMaterial
          transparent
          color="#1558C9"
          size={0.0035}
          sizeAttenuation
          depthWrite={false}
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </Points>

      <Points
        ref={limeRef}
        positions={limePositions}
        stride={3}
        frustumCulled={false}
        {...props}
      >
        <PointMaterial
          transparent
          color="#D4FF24"
          size={0.0055}
          sizeAttenuation
          depthWrite={false}
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

export default function ThreeCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 1.2], fov: 75 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: false,
        powerPreference: 'high-performance',
      }}
      className="w-full h-full pointer-events-none"
    >
      <FuturisticConstellation />
    </Canvas>
  );
}
