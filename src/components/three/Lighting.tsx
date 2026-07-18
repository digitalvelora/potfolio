// =============================================================================
// Velora — Scene Lighting
// Subtle, minimal lighting for premium dark aesthetic
// =============================================================================
'use client';

import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Environment } from '@react-three/drei';

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function LightingInner() {
  const cursorLightRef = useRef<THREE.PointLight>(null);
  const smoothMouse = useRef(new THREE.Vector3(0, 2, 4));
  const { viewport } = useThree();

  useFrame((state) => {
    if (!cursorLightRef.current) return;

    const pointer = state.pointer;
    const target = new THREE.Vector3(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      4
    );

    smoothMouse.current.lerp(target, 0.03);
    cursorLightRef.current.position.copy(smoothMouse.current);
  });

  return (
    <>
      {/* Ambient base — soft neutral */}
      <ambientLight intensity={0.25} color="#e0e0e8" />

      {/* Primary soft cyan */}
      <pointLight
        color="#22d3ee"
        intensity={0.8}
        position={[4, 4, 5]}
        distance={25}
        decay={2}
      />

      {/* Soft cool fill */}
      <pointLight
        color="#94a3b8"
        intensity={0.5}
        position={[-4, -2, 4]}
        distance={20}
        decay={2}
      />

      {/* Cursor-following subtle light */}
      <pointLight
        ref={cursorLightRef}
        color="#ffffff"
        intensity={0.3}
        distance={12}
        decay={2}
      />

      {/* Soft environment for reflections */}
      <Environment preset="city" />
    </>
  );
}

const Lighting = React.memo(LightingInner);
export default Lighting;
