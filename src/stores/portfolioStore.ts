// =============================================================================
// AetherGrowth Portfolio — Zustand State Store
// =============================================================================
'use client';

import { create } from 'zustand';
import type { PortfolioState, ViewMode } from '@/types/portfolio';

export const usePortfolioStore = create<PortfolioState>((set) => ({
  // Sphere state
  sphereRotation: { x: 0, y: 0 },
  savedRotation: null,
  isRotationFrozen: false,
  isDragging: false,

  // Project state
  focusedProjectId: null,
  selectedProjectId: null,
  hoveredProjectId: null,

  // View state
  viewMode: 'sphere' as ViewMode,
  isTransitioning: false,
  isLoaded: false,

  // Actions
  setSphereRotation: (rotation) => set({ sphereRotation: rotation }),

  setFocusedProject: (id) => set({ focusedProjectId: id }),

  selectProject: (id) =>
    set((state) => ({
      selectedProjectId: id,
      isTransitioning: true,
      savedRotation: id ? { ...state.sphereRotation } : null,
      isRotationFrozen: !!id,
      viewMode: id ? 'transitioning' : 'sphere',
    })),

  setHoveredProject: (id) => set({ hoveredProjectId: id }),

  setViewMode: (mode) => set({ viewMode: mode }),

  setIsTransitioning: (value) => set({ isTransitioning: value }),

  setIsLoaded: (value) => set({ isLoaded: value }),

  setIsDragging: (value) => set({ isDragging: value }),

  freezeRotation: () =>
    set((state) => ({
      isRotationFrozen: true,
      savedRotation: { ...state.sphereRotation },
    })),

  unfreezeRotation: () =>
    set({
      isRotationFrozen: false,
      selectedProjectId: null,
      viewMode: 'sphere',
      isTransitioning: false,
    }),
}));
