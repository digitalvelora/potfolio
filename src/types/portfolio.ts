// =============================================================================
// Velora Portfolio — Type Definitions
// =============================================================================

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  resultValue: string;
  color: string;
  secondaryColor: string;
  statistics: { label: string; value: number; suffix?: string }[];
  features: string[];
}

// =============================================================================
// State Types
// =============================================================================

export type ViewMode = 'sphere' | 'transitioning' | 'caseStudy';

export interface PortfolioState {
  // Sphere
  sphereRotation: { x: number; y: number };
  savedRotation: { x: number; y: number } | null;
  isRotationFrozen: boolean;
  isDragging: boolean;

  // Projects
  focusedProjectId: string | null;
  selectedProjectId: string | null;
  hoveredProjectId: string | null;

  // View
  viewMode: ViewMode;
  isTransitioning: boolean;
  isLoaded: boolean;

  // Actions
  setSphereRotation: (rotation: { x: number; y: number }) => void;
  setFocusedProject: (id: string | null) => void;
  selectProject: (id: string | null) => void;
  setHoveredProject: (id: string | null) => void;
  setViewMode: (mode: ViewMode) => void;
  setIsTransitioning: (value: boolean) => void;
  setIsLoaded: (value: boolean) => void;
  setIsDragging: (value: boolean) => void;
  freezeRotation: () => void;
  unfreezeRotation: () => void;
}

// =============================================================================
// Performance Types
// =============================================================================

export type QualityTier = 'high' | 'medium' | 'low';

export interface PerformanceSettings {
  tier: QualityTier;
  sphereParticleCount: number;
  fieldParticleCount: number;
  dpr: number;
  enableBloom: boolean;
  enableDOF: boolean;
  enableAO: boolean;
  enableChromaticAberration: boolean;
  enableShadows: boolean;
  enableReflections: boolean;
}

// =============================================================================
// 3D Types
// =============================================================================

export interface ProjectNodeData {
  project: Project;
  position: [number, number, number];
  index: number;
}

export interface SphereUniforms {
  uTime: { value: number };
  uMouse: { value: [number, number, number] };
  uBreathIntensity: { value: number };
  uRotationSpeed: { value: number };
  uColorA: { value: [number, number, number] };
  uColorB: { value: [number, number, number] };
  uOpacity: { value: number };
}
