// =============================================================================
// Velora — Background Particle Field
// Atmospheric floating dust with subtle twinkle effect
// =============================================================================
'use client';

/* eslint-disable react-hooks/purity */

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface ParticleFieldProps {
  count?: number;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function ParticleFieldInner({ count = 800 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  // Pre-compute random positions, sizes, offsets for drift and twinkle
  const { geometry, driftSpeeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const opacities = new Float32Array(count);
    const dSpeeds = new Float32Array(count * 3); // drift velocity per axis
    const tPhases = new Float32Array(count); // twinkle phase offset

    for (let i = 0; i < count; i++) {
      // Scatter in a large sphere (radius 20) using rejection sampling
      let x: number, y: number, z: number, len: number;
      do {
        x = (Math.random() - 0.5) * 2;
        y = (Math.random() - 0.5) * 2;
        z = (Math.random() - 0.5) * 2;
        len = Math.sqrt(x * x + y * y + z * z);
      } while (len > 1 || len < 0.15); // keep inside unit sphere, away from center

      const radius = 4 + Math.random() * 16; // 4‒20 radius
      positions[i * 3] = x * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = z * radius;

      sizes[i] = 0.5 + Math.random() * 2.0;
      opacities[i] = 0.15 + Math.random() * 0.35;

      // Very slow random drift
      dSpeeds[i * 3] = (Math.random() - 0.5) * 0.004;
      dSpeeds[i * 3 + 1] = (Math.random() - 0.5) * 0.003;
      dSpeeds[i * 3 + 2] = (Math.random() - 0.5) * 0.004;

      tPhases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aOpacity', new THREE.BufferAttribute(opacities, 1));

    return { geometry: geo, driftSpeeds: dSpeeds };
  }, [count]);

  // Per-frame: drift + twinkle
  useFrame((state) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.getAttribute(
      'position'
    ) as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Slow drift
      posArr[i3] += driftSpeeds[i3];
      posArr[i3 + 1] += driftSpeeds[i3 + 1];
      posArr[i3 + 2] += driftSpeeds[i3 + 2];

      // Wrap particles that drift too far (radius 22)
      const dist = Math.sqrt(
        posArr[i3] ** 2 + posArr[i3 + 1] ** 2 + posArr[i3 + 2] ** 2
      );
      if (dist > 22) {
        const scale = 5 / dist;
        posArr[i3] *= scale;
        posArr[i3 + 1] *= scale;
        posArr[i3 + 2] *= scale;
      }
    }
    posAttr.needsUpdate = true;

    // Slow global rotation for ambient movement
    pointsRef.current.rotation.y = t * 0.008;
    pointsRef.current.rotation.x = Math.sin(t * 0.01) * 0.05;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        size={1.5}
        sizeAttenuation
        transparent
        opacity={0.25}
        color="#f0f0ff"
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const ParticleField = React.memo(ParticleFieldInner);
export default ParticleField;
