// =============================================================================
// MagneticButton Component
// Premium button with magnetic hover attraction and ripple effects
// =============================================================================

'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  magneticStrength?: number;
  magneticRadius?: number;
}

export function MagneticButton({
  children,
  onClick,
  href,
  className = '',
  variant = 'primary',
  size = 'md',
  magneticStrength = 0.8,
  magneticRadius = 150,
}: MagneticButtonProps) {
  const [isHovering, setIsHovering] = useState(false);
  const [magneticX, setMagneticX] = useState(0);
  const [magneticY, setMagneticY] = useState(0);
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current || !isHovering) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;

    const distanceX = e.clientX - buttonCenterX;
    const distanceY = e.clientY - buttonCenterY;
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

    if (distance < magneticRadius) {
      setMagneticX(distanceX * magneticStrength * 0.2);
      setMagneticY(distanceY * magneticStrength * 0.2);
    } else {
      setMagneticX(0);
      setMagneticY(0);
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setMagneticX(0);
    setMagneticY(0);
  };

  const baseStyles = {
    sm: 'h-10 px-4 text-xs',
    md: 'h-12 px-6 text-sm',
    lg: 'h-14 px-8 text-base',
  };

  const variantStyles = {
    primary:
      'bg-cyan-accent text-[#071114] font-bold hover:bg-[#67e8f9] hover:shadow-lg hover:shadow-cyan-accent/20',
    secondary:
      'border border-white/10 bg-white/3 text-star-white font-semibold backdrop-blur hover:border-cyan-accent/40 hover:bg-white/6 hover:shadow-lg hover:shadow-cyan-accent/10',
  };

  const props = href ? { href } : { onClick };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: magneticX,
        y: magneticY,
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
        mass: 0.5,
      }}
    >
      <motion.button
        ref={buttonRef as React.Ref<HTMLButtonElement>}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className={`relative overflow-hidden rounded-lg font-medium transition-all duration-300 ${baseStyles[size]} ${variantStyles[variant]} ${className}`}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {/* Ripple effect on click */}
        <motion.span
          className="absolute inset-0 rounded-lg bg-white/10"
          initial={{ scale: 0, opacity: 0.5 }}
          whileTap={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.6 }}
        />

        {/* Content */}
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>
      </motion.button>
    </motion.div>
  );
}

// =============================================================================
// Animated Button with Underline
// Smooth underline animation on hover
// =============================================================================

interface AnimatedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export function AnimatedButton({
  children,
  onClick,
  href,
  className = '',
}: AnimatedButtonProps) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <motion.a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={`relative inline-flex items-center gap-2 ${className}`}
    >
      {children}
      <motion.span
        className="absolute bottom-0 left-0 h-px bg-cyan-accent"
        animate={{
          scaleX: isHovering ? 1 : 0,
          originX: 0,
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.a>
  );
}
