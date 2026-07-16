// =============================================================================
// Focus Detection Hook
// Determines which project node is closest to the camera (front-facing)
// =============================================================================
'use client';

import { useRef, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/stores/portfolioStore';

const FOCUS_THRESHOLD = 0.6; // Radians — max angle from camera to be considered "focusable"
const DEBOUNCE_TIME = 0.15; // Seconds — debounce to avoid flicker

interface ProjectPosition {
  id: string;
  worldPosition: THREE.Vector3;
}

export function useFocusDetection(projectPositions: ProjectPosition[]) {
  const { camera } = useThree();
  const setFocusedProject = usePortfolioStore((s) => s.setFocusedProject);
  const isTransitioning = usePortfolioStore((s) => s.isTransitioning);
  const selectedProjectId = usePortfolioStore((s) => s.selectedProjectId);

  const lastFocusedRef = useRef<string | null>(null);
  const debounceTimerRef = useRef(0);
  const candidateRef = useRef<string | null>(null);

  const findClosestProject = useCallback(() => {
    if (projectPositions.length === 0) return null;

    const cameraDir = new THREE.Vector3();
    camera.getWorldDirection(cameraDir);

    let minAngle = Infinity;
    let closestId: string | null = null;

    for (const pp of projectPositions) {
      const toProject = pp.worldPosition.clone().sub(camera.position).normalize();
      const angle = cameraDir.angleTo(toProject);

      if (angle < minAngle && angle < FOCUS_THRESHOLD) {
        minAngle = angle;
        closestId = pp.id;
      }
    }

    return closestId;
  }, [camera, projectPositions]);

  useFrame((_, delta) => {
    // Don't update focus during transitions or when a project is selected
    if (isTransitioning || selectedProjectId) return;

    const closest = findClosestProject();

    if (closest !== candidateRef.current) {
      candidateRef.current = closest;
      debounceTimerRef.current = 0;
    } else {
      debounceTimerRef.current += delta;
    }

    // Only update if candidate has been stable for debounce period
    if (
      debounceTimerRef.current >= DEBOUNCE_TIME &&
      candidateRef.current !== lastFocusedRef.current
    ) {
      lastFocusedRef.current = candidateRef.current;
      setFocusedProject(candidateRef.current);
    }
  });
}
