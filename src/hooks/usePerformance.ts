// =============================================================================
// Performance Detection Hook
// Adapts quality settings based on device capabilities
// =============================================================================
'use client';

import { useState, useEffect, useMemo } from 'react';
import type { PerformanceSettings, QualityTier } from '@/types/portfolio';

function detectTier(): QualityTier {
  if (typeof window === 'undefined') return 'high';

  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );

  if (isMobile) return 'low';

  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;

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
    sphereParticleCount: 1000,
    fieldParticleCount: 0,
    dpr: Math.min(window?.devicePixelRatio || 2, 2),
    enableBloom: false,
    enableDOF: false,
    enableAO: false,
    enableChromaticAberration: false,
    enableShadows: false,
    enableReflections: true,
  },
  medium: {
    tier: 'medium',
    sphereParticleCount: 600,
    fieldParticleCount: 0,
    dpr: Math.min(window?.devicePixelRatio || 1.5, 1.5),
    enableBloom: false,
    enableDOF: false,
    enableAO: false,
    enableChromaticAberration: false,
    enableShadows: false,
    enableReflections: false,
  },
  low: {
    tier: 'low',
    sphereParticleCount: 400,
    fieldParticleCount: 0,
    dpr: 1,
    enableBloom: false,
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
    setTimeout(() => setTier(detectTier()), 0);
  }, []);

  const settings = useMemo(() => {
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
