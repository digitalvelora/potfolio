// =============================================================================
// Project Selection Hook
// Manages project selection, camera fly-in, and case study transitions
// =============================================================================
'use client';

import { useCallback, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { usePortfolioStore } from '@/stores/portfolioStore';

interface UseProjectSelectionReturn {
  handleSelect: (projectId: string, targetPosition: THREE.Vector3) => void;
  handleDeselect: () => void;
}

export function useProjectSelection(): UseProjectSelectionReturn {
  const { camera } = useThree();
  const selectProject = usePortfolioStore((s) => s.selectProject);
  const setViewMode = usePortfolioStore((s) => s.setViewMode);
  const setIsTransitioning = usePortfolioStore((s) => s.setIsTransitioning);
  const unfreezeRotation = usePortfolioStore((s) => s.unfreezeRotation);
  const savedRotation = usePortfolioStore((s) => s.savedRotation);

  const savedCameraPos = useRef(new THREE.Vector3());
  const savedCameraLookAt = useRef(new THREE.Vector3());
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const handleSelect = useCallback(
    (projectId: string, targetPosition: THREE.Vector3) => {
      // Kill any running timeline
      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      // Save current camera state
      savedCameraPos.current.copy(camera.position);
      camera.getWorldDirection(savedCameraLookAt.current);
      savedCameraLookAt.current.add(camera.position);

      // Freeze sphere and set selection
      selectProject(projectId);

      // Calculate fly-to position (offset from the project node)
      const flyToPosition = targetPosition
        .clone()
        .normalize()
        .multiplyScalar(targetPosition.length() + 1.8);

      // Create cinematic camera timeline
      const tl = gsap.timeline({
        onComplete: () => {
          setViewMode('caseStudy');
          setIsTransitioning(false);
        },
      });

      tl.to(
        camera.position,
        {
          x: flyToPosition.x,
          y: flyToPosition.y,
          z: flyToPosition.z,
          duration: 1.8,
          ease: 'power3.inOut',
          onUpdate: () => {
            camera.lookAt(targetPosition);
          },
        },
        0
      );

      timelineRef.current = tl;
    },
    [camera, selectProject, setViewMode, setIsTransitioning]
  );

  const handleDeselect = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    setIsTransitioning(true);
    setViewMode('transitioning');

    const tl = gsap.timeline({
      onComplete: () => {
        unfreezeRotation();
      },
    });

    tl.to(
      camera.position,
      {
        x: savedCameraPos.current.x,
        y: savedCameraPos.current.y,
        z: savedCameraPos.current.z,
        duration: 1.5,
        ease: 'power3.inOut',
        onUpdate: () => {
          camera.lookAt(0, 0, 0);
        },
      },
      0
    );

    timelineRef.current = tl;
  }, [camera, unfreezeRotation, setIsTransitioning, setViewMode]);

  return { handleSelect, handleDeselect };
}
