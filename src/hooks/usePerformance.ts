// =============================================================================
// Performance Detection Hook
// Adapts quality settings based on device capabilities
// =============================================================================
'use client';

import { useState, useEffect, useMemo } from 'react';
import type { PerformanceSettings, QualityTier } from '@/types/portfolio';

function detectTier(): QualityTier {
  if (typeof window === 'undefined') return 'high';

  // Check for mobile
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );

  if (isMobile) return 'low';

  // Check hardware concurrency (CPU cores)
  const cores = navigator.hardwareConcurrency || 4;

  // Check device memory (Chrome only)
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;

  // Check if WebGL2 is available
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2');
  const hasWebGL2 = !!gl;

  if (!hasWebGL2 || cores <= 2 || memory <= 2) return 'low';
  if (cores <= 4 || memory <= 4) return 'medium';

  return 'high';
}

const SETTINGS: Record<QualityTier, PerformanceSettings> = {
  high: {
    tier: 'high',
    sphereParticleCount: 2000,
    fieldParticleCount: 800,
    dpr: Math.min(window?.devicePixelRatio || 2, 2),
    enableBloom: true,
    enableDOF: true,
    enableAO: true,
    enableChromaticAberration: true,
    enableShadows: true,
    enableReflections: true,
  },
  medium: {
    tier: 'medium',
    sphereParticleCount: 1200,
    fieldParticleCount: 400,
    dpr: Math.min(window?.devicePixelRatio || 1.5, 1.5),
    enableBloom: true,
    enableDOF: false,
    enableAO: false,
    enableChromaticAberration: false,
    enableShadows: false,
    enableReflections: true,
  },
  low: {
    tier: 'low',
    sphereParticleCount: 600,
    fieldParticleCount: 200,
    dpr: 1,
    enableBloom: true,
    enableDOF: false,
    enableAO: false,
    enableChromaticAberration: false,
    enableShadows: false,
    enableReflections: false,
  },
};

export function usePerformance(): PerformanceSettings {
  const [tier, setTier] = useState<QualityTier>('high');

  useEffect(() => {
    setTier(detectTier());
  }, []);

  const settings = useMemo(() => {
    // Create a safe copy with correct DPR for current environment
    const base = { ...SETTINGS[tier] };
    if (typeof window !== 'undefined') {
      base.dpr = tier === 'high'
        ? Math.min(window.devicePixelRatio, 2)
        : tier === 'medium'
        ? Math.min(window.devicePixelRatio, 1.5)
        : 1;
    }
    return base;
  }, [tier]);

  return settings;
}
