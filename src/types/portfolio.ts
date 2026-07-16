// =============================================================================
// AetherGrowth Portfolio — Type Definitions
// =============================================================================

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  shortDescription: string;
  thumbnail: string;
  resultMetric: string;
  resultValue: string;
  color: string;
  caseStudy: CaseStudy;
}

export type ProjectCategory =
  | 'E-Commerce'
  | 'SaaS'
  | 'Healthcare'
  | 'FinTech'
  | 'Real Estate'
  | 'Education'
  | 'Agency'
  | 'AI/ML';

export interface CaseStudy {
  heroImage: string;
  heroTagline: string;
  websiteUrl: string;
  metrics: Metric[];
  timeline: TimelineEvent[];
  seoData: SEODataPoint[];
  automationWorkflow: WorkflowStep[];
  technologies: Technology[];
  testimonial: Testimonial;
}

export interface Metric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  previousValue?: number;
  icon: MetricIcon;
  color: string;
}

export type MetricIcon =
  | 'revenue'
  | 'traffic'
  | 'conversion'
  | 'ranking'
  | 'speed'
  | 'engagement'
  | 'leads'
  | 'roi';

export interface TimelineEvent {
  id: string;
  month: string;
  title: string;
  description: string;
  type: 'milestone' | 'launch' | 'optimization' | 'result';
}

export interface SEODataPoint {
  month: string;
  organicTraffic: number;
  keywords: number;
  ranking: number;
  conversions: number;
}

export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  connections: string[];
  position: { x: number; y: number };
}

export interface Technology {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'database' | 'cloud' | 'analytics' | 'automation';
  color: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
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
