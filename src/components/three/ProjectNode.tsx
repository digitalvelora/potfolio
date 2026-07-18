// =============================================================================
// Velora — Individual Project Node
// Refined glass card with subtle spring animation
// =============================================================================
'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Billboard, Html } from '@react-three/drei';
import { useSpring, animated } from '@react-spring/three';
import type { Project } from '@/types/portfolio';

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface ProjectNodeProps {
  project: Project;
  position: [number, number, number];
  isFocused: boolean;
  isHovered: boolean;
  isSelected: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string, position: THREE.Vector3) => void;
  fadeOpacity: number;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function ProjectNodeInner({
  project,
  position,
  isFocused,
  isHovered,
  isSelected,
  onHover,
  onClick,
  fadeOpacity,
}: ProjectNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const dotRef = useRef<THREE.Mesh>(null);
  const dotGlow = useRef(0);

  // Softer spring — subtle scale on hover
  const targetScale = isSelected ? 1.1 : isHovered ? 1.08 : isFocused ? 1.04 : 1;
  const { scale } = useSpring({
    scale: targetScale,
    config: { mass: 1, tension: 320, friction: 32 },
  });

  // Dot glow animation
  useFrame((_, delta) => {
    if (!dotRef.current) return;
    const targetGlow = isFocused || isHovered ? 1 : 0.4;
    dotGlow.current += (targetGlow - dotGlow.current) * Math.min(delta * 4, 1);

    const mat = dotRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = dotGlow.current * fadeOpacity;
  });

  // Event handlers
  const handlePointerOver = (e: THREE.Event) => {
    (e as unknown as { stopPropagation: () => void }).stopPropagation();
    onHover(project.id);
  };

  const handlePointerOut = () => {
    onHover(null);
  };

  const handleClick = (e: THREE.Event) => {
    (e as unknown as { stopPropagation: () => void }).stopPropagation();
    onClick(project.id, new THREE.Vector3(...position));
  };

  return (
    <animated.group
      ref={groupRef}
      position={position}
      scale={scale}
    >
      <Billboard follow lockX={false} lockY={false} lockZ={false}>
        {/* Invisible hit area */}
        <mesh
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <planeGeometry args={[1.6, 1.0]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>

        {/* Small indicator dot */}
        <mesh ref={dotRef} position={[0, 0, -0.005]}>
          <circleGeometry args={[0.05, 20]} />
          <meshBasicMaterial
            color={project.color}
            transparent
            opacity={fadeOpacity * 0.6}
            depthWrite={false}
          />
        </mesh>

        {/* Clean card via HTML overlay */}
        <Html
          center
          distanceFactor={6}
          style={{
            opacity: fadeOpacity,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '148px',
              padding: '10px 12px',
              background: 'rgba(9, 9, 11, 0.85)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderRadius: '8px',
              color: '#f0f0f5',
              fontFamily: 'Inter, system-ui, sans-serif',
              userSelect: 'none',
              transform: 'translateY(40px)',
            }}
          >
            {/* Thin accent line */}
            <div
              style={{
                height: '1.5px',
                width: '24px',
                background: project.color,
                borderRadius: '1px',
                marginBottom: '8px',
                opacity: 0.8,
              }}
            />
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.02em',
                marginBottom: '3px',
                lineHeight: 1.3,
              }}
            >
              {project.title}
            </div>
            <div
              style={{
                fontSize: '9px',
                opacity: 0.4,
                marginBottom: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              {project.category}
            </div>
            <div
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: project.color,
                opacity: 0.9,
              }}
            >
              {project.resultValue}
            </div>
          </div>
        </Html>
      </Billboard>
    </animated.group>
  );
}

const ProjectNode = React.memo(ProjectNodeInner);
export default ProjectNode;
