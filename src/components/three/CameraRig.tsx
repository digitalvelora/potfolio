// =============================================================================
// Velora - Camera Rig
// GSAP entry animation + very subtle idle floating
// =============================================================================
'use client';

/* eslint-disable react-hooks/immutability */

import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { usePortfolioStore } from '@/stores/portfolioStore';

const DEFAULT_CAMERA = {
  position: { x: 0, y: 0, z: 6 },
  fov: 42,
  zoom: 1,
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function CameraRigInner() {
  const { camera, size } = useThree();
  const setIsLoaded = usePortfolioStore((s) => s.setIsLoaded);
  const isLoaded = usePortfolioStore((s) => s.isLoaded);
  const selectedProjectId = usePortfolioStore((s) => s.selectedProjectId);
  const viewMode = usePortfolioStore((s) => s.viewMode);
  const hasAnimated = useRef(false);
  const previousProjectId = useRef<string | null>(null);
  const resetTween = useRef<gsap.core.Tween | null>(null);
  const isResetting = useRef(false);

  // Compute responsive target Z based on aspect ratio to prevent mobile cut-off
  const aspect = size.width / size.height;
  const targetZ = aspect < 0.75 
    ? Math.min(10.5, 6 * (0.75 / aspect))
    : 6;

  // Entry animation - zoom in from closer starting point
  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    gsap.to(camera.position, {
      z: targetZ,
      duration: 1.8,
      ease: 'power3.out',
      onUpdate: () => {
        camera.lookAt(0, 0, 0);
      },
      onComplete: () => {
        setIsLoaded(true);
      },
    });
  }, [camera, setIsLoaded, targetZ]);

  useEffect(() => {
    const hadProject = previousProjectId.current !== null;
    const returnedToSphere = hadProject && selectedProjectId === null && viewMode === 'sphere';
    previousProjectId.current = selectedProjectId;

    if (!returnedToSphere) return;

    resetTween.current?.kill();
    isResetting.current = true;

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = DEFAULT_CAMERA.fov;
    }
    camera.zoom = DEFAULT_CAMERA.zoom;
    camera.updateProjectionMatrix();

    resetTween.current = gsap.to(camera.position, {
      x: DEFAULT_CAMERA.position.x,
      y: DEFAULT_CAMERA.position.y,
      z: targetZ,
      duration: 0.45,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: () => {
        camera.lookAt(0, 0, 0);
      },
      onComplete: () => {
        camera.position.set(
          DEFAULT_CAMERA.position.x,
          DEFAULT_CAMERA.position.y,
          targetZ
        );
        camera.lookAt(0, 0, 0);
        isResetting.current = false;
        resetTween.current = null;
      },
    });
  }, [camera, selectedProjectId, viewMode, targetZ]);

  // Very subtle idle floating
  useFrame((state) => {
    if (!isLoaded || isResetting.current) return;

    const t = state.clock.elapsedTime;
    const yOffset = Math.sin(t * 0.25) * 0.04;
    const xOffset = Math.sin(t * 0.15) * 0.02;

    const currentProjectId = usePortfolioStore.getState().selectedProjectId;
    if (!currentProjectId) {
      camera.position.y = yOffset;
      camera.position.x = xOffset;
      camera.position.z = targetZ;
      camera.lookAt(0, 0, 0);
    }
  });

  return null;
}

const CameraRig = React.memo(CameraRigInner);
export default CameraRig;
