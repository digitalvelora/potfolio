// =============================================================================
// Velora — Project Nodes Container
// Distributes projects on opposite sides of the sphere, manages state
// =============================================================================
'use client';

import React, { useRef, useMemo, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { useFocusDetection } from '@/hooks/useFocusDetection';
import { useProjectSelection } from '@/hooks/useProjectSelection';
import { projects } from '@/data/projects';
import ProjectNode from '@/components/three/ProjectNode';

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function ProjectNodesInner() {
  const groupRef = useRef<THREE.Group>(null);

  // Store state
  const sphereRotation = usePortfolioStore((s) => s.sphereRotation);
  const focusedProjectId = usePortfolioStore((s) => s.focusedProjectId);
  const selectedProjectId = usePortfolioStore((s) => s.selectedProjectId);
  const hoveredProjectId = usePortfolioStore((s) => s.hoveredProjectId);
  const setHoveredProject = usePortfolioStore((s) => s.setHoveredProject);

  // Selection handler (camera fly-in)
  const { handleSelect } = useProjectSelection();

  // Distribute projects evenly on a circle in the XZ plane with orbit radius 2.2
  const nodePositions = useMemo(() => {
    const radius = 2.2;
    return projects.map((_, i) => {
      const angle = (i / projects.length) * 2 * Math.PI;
      return [
        radius * Math.cos(angle),
        0,
        radius * Math.sin(angle)
      ] as [number, number, number];
    });
  }, []);

  // Focus detection
  const projectPositions = useMemo(() => {
    return projects.map((proj, i) => ({
      id: proj.id,
      worldPosition: new THREE.Vector3(...nodePositions[i]),
    }));
  }, [nodePositions]);

  useFocusDetection(projectPositions);

  // Slower idle rotation to match sphere
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.x = sphereRotation.x;
    groupRef.current.rotation.y = sphereRotation.y + t * 0.03;
  });

  // Handlers
  const handleHover = useCallback(
    (id: string | null) => {
      setHoveredProject(id);
    },
    [setHoveredProject]
  );

  const handleClick = (id: string, position: THREE.Vector3) => {
    handleSelect(id, position);
  };

  // Compute fade opacity per project
  const getFadeOpacity = useCallback(
    (projectId: string): number => {
      if (selectedProjectId) {
        return projectId === selectedProjectId ? 1.0 : 0.15;
      }
      if (focusedProjectId) {
        return projectId === focusedProjectId ? 1.0 : 0.7;
      }
      return 1.0;
    },
    [selectedProjectId, focusedProjectId]
  );

  return (
    <group ref={groupRef}>
      {projects.map((project, index) => (
        <ProjectNode
          key={project.id}
          project={project}
          position={nodePositions[index]}
          isFocused={focusedProjectId === project.id}
          isHovered={hoveredProjectId === project.id}
          isSelected={selectedProjectId === project.id}
          onHover={handleHover}
          onClick={handleClick}
          fadeOpacity={getFadeOpacity(project.id)}
        />
      ))}
    </group>
  );
}

const ProjectNodes = React.memo(ProjectNodesInner);
export default ProjectNodes;
