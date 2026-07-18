// =============================================================================
// Velora — Post-Processing Effects
// Bloom + Vignette, conditionally enabled based on performance tier
// =============================================================================
'use client';

import React from 'react';
import {
  EffectComposer,
  Bloom,
  Vignette,
} from '@react-three/postprocessing';
import { usePerformance } from '@/hooks/usePerformance';

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function EffectsInner() {
  const perf = usePerformance();

  // Even on low tier we keep a subtle bloom; completely disabling looks flat
  if (!perf.enableBloom) return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={1.5}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <Vignette offset={0.3} darkness={0.7} />
    </EffectComposer>
  );
}

const Effects = React.memo(EffectsInner);
export default Effects;
