// =============================================================================
// AnimatedText Component
// Cinematic text reveals with character stagger and 3D perspective
// =============================================================================

'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { use3DMouseTracking } from '@/hooks/useAnimations';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  enableMouseTracking?: boolean;
  maxRotation?: number;
}

export function AnimatedText({
  text,
  className = '',
  delay = 0,
  stagger = 0.04,
  enableMouseTracking = false,
  maxRotation = 5,
}: AnimatedTextProps) {
  const rotation = use3DMouseTracking(maxRotation, enableMouseTracking);
  const characters = text.split('');

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const characterVariants = {
    hidden: {
      opacity: 0,
      y: 12,
      rotateZ: -2,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateZ: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
        mass: 0.5,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{
        perspective: '1000px',
        rotateX: enableMouseTracking ? rotation.rotateX : 0,
        rotateY: enableMouseTracking ? rotation.rotateY : 0,
      }}
    >
      <motion.span className={`inline-flex flex-wrap gap-[0.15em] ${className}`}>
        {characters.map((char, i) => (
          <motion.span
            key={`${char}-${i}`}
            variants={characterVariants}
            style={{
              display: 'inline-block',
              whiteSpace: char === ' ' ? 'pre' : 'normal',
            }}
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </motion.div>
  );
}

// =============================================================================
// Split Text Component (word-based animation)
// =============================================================================

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
}

export function SplitText({
  text,
  className = '',
  delay = 0,
  stagger = 0.1,
}: SplitTextProps) {
  const words = text.split(' ');

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {words.map((word, i) => (
        <motion.span key={`${word}-${i}`} variants={wordVariants}>
          {word}
          {i < words.length - 1 && ' '}
        </motion.span>
      ))}
    </motion.div>
  );
}
