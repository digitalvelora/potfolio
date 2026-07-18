// =============================================================================
// ScrollTrigger Component
// Triggers animations when elements come into view
// =============================================================================

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal, useParallax } from '@/hooks/useAnimations';
import { Variants } from 'framer-motion';

interface ScrollTriggerProps {
  children: React.ReactNode;
  variants: Variants;
  className?: string;
  threshold?: number;
  triggerOnce?: boolean;
  delay?: number;
}

export function ScrollTrigger({
  children,
  variants,
  className = '',
  threshold = 0.2,
  triggerOnce = true,
  delay = 0,
}: ScrollTriggerProps) {
  const { ref, controls } = useScrollReveal({
    threshold,
    triggerOnce,
  });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className={className}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </motion.div>
  );
}

// =============================================================================
// Stagger Container for Scroll Animations
// =============================================================================

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  staggerChildren?: number;
}

export function StaggerContainer({
  children,
  className = '',
  delay = 0,
  threshold = 0.2,
  staggerChildren = 0.1,
}: StaggerContainerProps) {
  const { ref, controls } = useScrollReveal({
    threshold,
    triggerOnce: true,
  });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// =============================================================================
// ParallaxScroll Component
// Creates parallax effect with depth layers
// =============================================================================

interface ParallaxScrollProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  direction?: 'up' | 'down';
}

export function ParallaxScroll({
  children,
  className = '',
  speed = 0.5,
  direction = 'up',
}: ParallaxScrollProps) {
  const { ref, offset } = useParallax(speed);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        y: direction === 'up' ? offset : -offset,
      }}
    >
      {children}
    </motion.div>
  );
}

// =============================================================================
// Fade In on Scroll
// Simple fade in with optional scale and rotation
// =============================================================================

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  scale?: number;
  rotation?: number;
}

export function FadeInOnScroll({
  children,
  className = '',
  delay = 0,
  duration = 0.8,
  scale = 1,
  rotation = 0,
}: FadeInProps) {
  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: scale === 1 ? 1 : scale * 0.9,
      rotate: rotation,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: scale,
      rotate: 0,
      transition: {
        duration,
        delay,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  };

  return (
    <ScrollTrigger variants={variants} className={className} delay={delay}>
      {children}
    </ScrollTrigger>
  );
}

// =============================================================================
// Slide In Component
// Slides in from left or right
// =============================================================================

interface SlideInProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'left' | 'right';
  delay?: number;
  duration?: number;
  distance?: number;
}

export function SlideIn({
  children,
  className = '',
  direction = 'left',
  delay = 0,
  duration = 0.8,
  distance = 60,
}: SlideInProps) {
  const variants: Variants = {
    hidden: {
      opacity: 0,
      x: direction === 'left' ? -distance : distance,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration,
        delay,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  };

  return (
    <ScrollTrigger variants={variants} className={className}>
      {children}
    </ScrollTrigger>
  );
}
