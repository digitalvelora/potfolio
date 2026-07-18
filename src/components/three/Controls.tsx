// =============================================================================
// Velora — Sphere Rotation Controls
// Mouse/touch drag to rotate, inertia, auto-rotation, double-click reset
// Tuned for smooth, buttery interaction with no jitter
// =============================================================================
'use client';

import React, { useRef, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { usePortfolioStore } from '@/stores/portfolioStore';

// ---------------------------------------------------------------------------
// Constants — tuned for precision
// ---------------------------------------------------------------------------

const FRICTION = 0.92;
const IDLE_SPEED = 0.0005;
const IDLE_TIMEOUT = 3.0;
const SENSITIVITY = 0.004;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function ControlsInner() {
  const { gl } = useThree();

  const setSphereRotation = usePortfolioStore((s) => s.setSphereRotation);
  const setIsDragging = usePortfolioStore((s) => s.setIsDragging);

  const isDragging = useRef(false);
  const startPointer = useRef({ x: 0, y: 0 });
  const rotationRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const lastPointer = useRef({ x: 0, y: 0 });
  const idleTimer = useRef(0);
  const idleBlend = useRef(0);

  const handlePointerDown = useCallback(
    (e: PointerEvent) => {
      const frozen = usePortfolioStore.getState().isRotationFrozen;
      if (frozen) return;

      isDragging.current = true;
      setIsDragging(true);
      idleTimer.current = 0;
      idleBlend.current = 0;

      startPointer.current = { x: e.clientX, y: e.clientY };
      lastPointer.current = { x: e.clientX, y: e.clientY };
      velocityRef.current = { x: 0, y: 0 };

      gl.domElement.setPointerCapture(e.pointerId);
    },
    [gl, setIsDragging]
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!isDragging.current) return;

      const dx = e.clientX - lastPointer.current.x;
      const dy = e.clientY - lastPointer.current.y;

      rotationRef.current.y += dx * SENSITIVITY;
      rotationRef.current.x += dy * SENSITIVITY;

      rotationRef.current.x = Math.max(
        -Math.PI / 3,
        Math.min(Math.PI / 3, rotationRef.current.x)
      );

      velocityRef.current.x = dy * SENSITIVITY;
      velocityRef.current.y = dx * SENSITIVITY;

      lastPointer.current = { x: e.clientX, y: e.clientY };

      setSphereRotation({ ...rotationRef.current });
    },
    [setSphereRotation]
  );

  const handlePointerUp = useCallback(
    (e: PointerEvent) => {
      if (!isDragging.current) return;

      isDragging.current = false;
      setIsDragging(false);
      gl.domElement.releasePointerCapture(e.pointerId);
    },
    [gl, setIsDragging]
  );

  const handleDoubleClick = useCallback(() => {
    const frozen = usePortfolioStore.getState().isRotationFrozen;
    if (frozen) return;

    const current = { ...rotationRef.current };
    gsap.to(current, {
      x: 0,
      y: 0,
      duration: 1.0,
      ease: 'power3.out',
      onUpdate: () => {
        rotationRef.current.x = current.x;
        rotationRef.current.y = current.y;
        setSphereRotation({ ...current });
      },
    });
    velocityRef.current = { x: 0, y: 0 };
  }, [setSphereRotation]);

  React.useEffect(() => {
    const el = gl.domElement;
    el.addEventListener('pointerdown', handlePointerDown);
    el.addEventListener('pointermove', handlePointerMove);
    el.addEventListener('pointerup', handlePointerUp);
    el.addEventListener('pointercancel', handlePointerUp);
    el.addEventListener('dblclick', handleDoubleClick);

    return () => {
      el.removeEventListener('pointerdown', handlePointerDown);
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerup', handlePointerUp);
      el.removeEventListener('pointercancel', handlePointerUp);
      el.removeEventListener('dblclick', handleDoubleClick);
    };
  }, [gl, handlePointerDown, handlePointerMove, handlePointerUp, handleDoubleClick]);

  useFrame((_, delta) => {
    const frozen = usePortfolioStore.getState().isRotationFrozen;
    if (frozen) return;

    if (!isDragging.current) {
      const vx = velocityRef.current.x;
      const vy = velocityRef.current.y;

      if (Math.abs(vx) > 0.00001 || Math.abs(vy) > 0.00001) {
        rotationRef.current.x += vx;
        rotationRef.current.y += vy;

        rotationRef.current.x = Math.max(
          -Math.PI / 3,
          Math.min(Math.PI / 3, rotationRef.current.x)
        );

        velocityRef.current.x *= FRICTION;
        velocityRef.current.y *= FRICTION;

        idleTimer.current = 0;
        idleBlend.current = 0;
      } else {
        idleTimer.current += delta;
      }

      if (idleTimer.current > IDLE_TIMEOUT) {
        idleBlend.current = Math.min(
          1,
          idleBlend.current + delta * 0.4
        );
        const t = idleBlend.current;
        const smooth = t * t * (3 - 2 * t);

        rotationRef.current.y += IDLE_SPEED * smooth;
      }

      setSphereRotation({ ...rotationRef.current });
    }
  });

  return null;
}

const Controls = React.memo(ControlsInner);
export default Controls;
