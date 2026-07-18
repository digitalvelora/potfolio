// =============================================================================
// Velora — Portfolio Universe (Main Canvas Wrapper)
// Composes all 3D components inside a React Three Fiber Canvas
// =============================================================================
'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import { usePerformance } from '@/hooks/usePerformance';

import SphereCore from '@/components/three/SphereCore';
import ProjectNodes from '@/components/three/ProjectNodes';
import Lighting from '@/components/three/Lighting';
import CameraRig from '@/components/three/CameraRig';
import Controls from '@/components/three/Controls';

// ---------------------------------------------------------------------------
// Inner scene — must live inside Canvas
// ---------------------------------------------------------------------------

function Scene() {
  const perf = usePerformance();

  return (
    <>
      <SphereCore particleCount={perf.sphereParticleCount} />
      <ProjectNodes />
      <Lighting />
      <CameraRig />
      <Controls />
      <AdaptiveDpr pixelated />
    </>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

function PortfolioUniverseInner() {
  const perf = usePerformance();

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
      }}
    >
      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 42,
          near: 0.1,
          far: 100,
        }}
        dpr={perf.dpr}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        style={{ background: '#09090b' }}
      >
        <color attach="background" args={['#09090b']} />
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}

const PortfolioUniverse = React.memo(PortfolioUniverseInner);
export default PortfolioUniverse;
