// =============================================================================
// Velora — Central Interactive Sphere
// Fibonacci-distributed particles with refined GLSL shaders
// Premium minimalist aesthetic — smaller, polished, subtle
// =============================================================================
'use client';

/* eslint-disable react-hooks/purity, react-hooks/refs */

import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { generateFibonacciPositions } from '@/utils/fibonacciSphere';
import { usePortfolioStore } from '@/stores/portfolioStore';

// ---------------------------------------------------------------------------
// Shader source
// ---------------------------------------------------------------------------

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uMouse;
  uniform float uBreathIntensity;

  attribute float aSize;
  attribute float aRandom;

  varying float vAlpha;
  varying float vNormalizedY;
  varying float vDistToCenter;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float n = mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x),
          mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
          mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z
    );
    return n;
  }

  void main() {
    vec3 pos = position;

    // Subtle breathing displacement
    float breathPhase = uTime * 0.6 + aRandom * 6.2831;
    float breathAmount = sin(breathPhase) * uBreathIntensity;
    float noiseVal = noise(pos * 2.0 + uTime * 0.1) * 0.06;
    vec3 normal = normalize(pos);
    pos += normal * (breathAmount + noiseVal);

    // Gentle cursor reactivity
    float distToMouse = length(pos - uMouse);
    float cursorInfluence = smoothstep(1.5, 0.0, distToMouse) * 0.12;
    pos += normal * cursorInfluence;

    // Fresnel-like alpha
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec3 viewDir = normalize(-mvPosition.xyz);
    vec3 worldNormal = normalize(normalMatrix * normal);
    float fresnel = 1.0 - abs(dot(viewDir, worldNormal));
    vAlpha = mix(0.2, 0.8, fresnel) * (0.7 + 0.3 * sin(uTime * 0.4 + aRandom * 3.14));

    vNormalizedY = (pos.y / 1.2) * 0.5 + 0.5;
    vDistToCenter = length(pos);

    gl_PointSize = aSize * (150.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;

  varying float vAlpha;
  varying float vNormalizedY;
  varying float vDistToCenter;

  void main() {
    vec2 center = gl_PointCoord - 0.5;
    float dist = length(center);
    if (dist > 0.5) discard;

    float softEdge = 1.0 - smoothstep(0.15, 0.5, dist);

    // Subtle cool-white to faint cyan gradient
    vec3 coolWhite = vec3(0.88, 0.9, 0.92);
    vec3 faintCyan = vec3(0.13, 0.83, 0.93);
    vec3 color = mix(coolWhite, faintCyan, vNormalizedY * 0.4);

    // Very subtle shimmer
    float shimmer = sin(vNormalizedY * 8.0 + uTime * 1.0) * 0.04 + 1.0;
    color *= shimmer;

    float alpha = softEdge * vAlpha * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`;

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface SphereCoreProps {
  particleCount?: number;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function SphereCoreInner({ particleCount = 1000 }: SphereCoreProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const mouseSmoothed = useRef(new THREE.Vector3(0, 0, 0));

  const { viewport } = useThree();
  const sphereRotation = usePortfolioStore((s) => s.sphereRotation);

  // Build geometry — smaller sphere radius of 1.2
  const { geometry } = useMemo(() => {
    const positions = generateFibonacciPositions(particleCount, 1.2);
    const sizeArr = new Float32Array(particleCount);
    const randomArr = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      sizeArr[i] = 0.8 + Math.random() * 1.8;
      randomArr[i] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizeArr, 1));
    geo.setAttribute('aRandom', new THREE.BufferAttribute(randomArr, 1));

    return { geometry: geo };
  }, [particleCount]);

  // Uniforms
  const uniformsRef = useRef({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector3(0, 0, 0) },
    uBreathIntensity: { value: 0.03 },
    uOpacity: { value: 1.0 },
  });

  // Per-frame animation
  useFrame((state) => {
    const t = state.clock.elapsedTime;

    uniformsRef.current.uTime.value = t;

    // Smooth mouse tracking
    const pointer = state.pointer;
    const targetMouse = new THREE.Vector3(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    mouseSmoothed.current.lerp(targetMouse, 0.04);
    uniformsRef.current.uMouse.value.copy(mouseSmoothed.current);

    // Apply rotation + subtle idle spin
    if (pointsRef.current) {
      const breathScale = 1.0 + Math.sin(t * 0.6) * 0.01;
      pointsRef.current.scale.setScalar(breathScale);

      pointsRef.current.rotation.x = sphereRotation.x;
      pointsRef.current.rotation.y = sphereRotation.y + t * 0.03;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniformsRef.current}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

const SphereCore = React.memo(SphereCoreInner);
export default SphereCore;
