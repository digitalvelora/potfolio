// =============================================================================
// Velora Animation Utilities
// Premium motion design configurations for cinematic interactions
// =============================================================================

import { Variants, Transition } from 'framer-motion';

// ============================================================================
// TEXT ANIMATIONS - Character Stagger, Reveals, 3D Depth
// ============================================================================

export const characterContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.1,
    },
  },
};

export const characterVariants: Variants = {
  hidden: { opacity: 0, y: 8, rotateZ: -2 },
  visible: {
    opacity: 1,
    y: 0,
    rotateZ: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
      mass: 0.5,
    },
  },
};

// Hero headline with 3D perspective depth
export const heroHeadlineVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    perspective: 1200,
    rotateX: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 1.2,
      ease: [0.23, 1, 0.320, 1],
      delayChildren: 0.2,
    },
  },
};

// ============================================================================
// BUTTON ANIMATIONS - Staggered Entrance, Magnetic Hover
// ============================================================================

export const buttonContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.5,
    },
  },
};

export const buttonVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 20,
      mass: 0.8,
    },
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3,
      type: 'spring',
      stiffness: 400,
      damping: 10,
    },
  },
  tap: {
    scale: 0.95,
  },
};

// ============================================================================
// SCROLL ANIMATIONS - Cards, Services, Process Steps
// ============================================================================

// Service card entrance with 3D tilt
export const serviceCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    rotateY: -8,
    scale: 0.95,
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateY: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: [0.23, 1, 0.320, 1],
    },
  }),
};

// Portfolio card scroll animation
export const portfolioCardVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    rotateZ: -2,
  },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    rotateZ: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.15,
      ease: [0.23, 1, 0.320, 1],
    },
  }),
};

// Process step slide animation (alternating left/right)
export const processStepVariants: Variants = {
  hidden: (i: number) => ({
    opacity: 0,
    x: i % 2 === 0 ? -60 : 60,
    y: 30,
  }),
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.23, 1, 0.320, 1],
    },
  }),
};

// ============================================================================
// STATS ANIMATIONS - Count-up, Progress Bars, Glowing
// ============================================================================

export const statsContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const statItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

// ============================================================================
// PARALLAX & SCROLL REVEAL
// ============================================================================

export const parallaxVariants: Variants = {
  hidden: { y: 100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.23, 1, 0.320, 1],
    },
  },
};

// ============================================================================
// CONTAINER STAGGER ANIMATIONS
// ============================================================================

export const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// ============================================================================
// GLOWING EFFECTS & MICRO-INTERACTIONS
// ============================================================================

export const glowAnimationVariants: Variants = {
  initial: { opacity: 0.5, scale: 0.8 },
  animate: {
    opacity: [0.5, 0.8, 0.5],
    scale: [0.8, 1.1, 0.8],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Hover glow pulse
export const hoverGlowVariants: Variants = {
  initial: {
    boxShadow: '0 0 0 0 rgba(34, 211, 238, 0.2)',
  },
  hover: {
    boxShadow: [
      '0 0 0 0 rgba(34, 211, 238, 0.4)',
      '0 0 0 20px rgba(34, 211, 238, 0)',
    ],
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

// ============================================================================
// TIMING CONFIGURATIONS
// ============================================================================

export const fastTransition: Transition = {
  duration: 0.3,
  ease: [0.23, 1, 0.320, 1],
};

export const standardTransition: Transition = {
  duration: 0.6,
  ease: [0.23, 1, 0.320, 1],
};

export const slowTransition: Transition = {
  duration: 1,
  ease: [0.23, 1, 0.320, 1],
};

export const springTransition: Transition = {
  type: 'spring',
  stiffness: 100,
  damping: 15,
  mass: 0.5,
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Creates a staggered animation with custom delay between children
 */
export const createStaggerVariants = (
  delayBetweenChildren: number,
  initialDelay: number = 0
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: delayBetweenChildren,
      delayChildren: initialDelay,
    },
  },
});

/**
 * Creates a 3D perspective effect on hover
 */
export const create3DTiltVariants = (rotationAmount: number = 8): Variants => ({
  hidden: {
    rotateX: 0,
    rotateY: 0,
    scale: 1,
  },
  hover: {
    rotateX: rotationAmount * 0.5,
    rotateY: rotationAmount,
    scale: 1.02,
    transition: { type: 'spring', stiffness: 400, damping: 40 },
  },
});

/**
 * Scroll-triggered fade and slide up
 */
export const createScrollRevealVariants = (delay: number = 0): Variants => ({
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.23, 1, 0.320, 1],
    },
  },
});

/**
 * Creates a counting animation for numbers
 */
export function countUpVariants(target: number, duration: number = 2) {
  return {
    initial: 0,
    target,
    transition: {
      duration,
      ease: 'easeOut',
    },
  };
}
