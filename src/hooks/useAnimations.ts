// =============================================================================
// useScrollReveal Hook
// Triggers animations when elements come into view using Intersection Observer
// =============================================================================

'use client';

import { useRef, useEffect, useState } from 'react';
import { useAnimation, useInView } from 'framer-motion';

interface UseScrollRevealOptions {
  threshold?: number;
  triggerOnce?: boolean;
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const {
    threshold = 0.2,
    triggerOnce = true,
  } = options;

  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: triggerOnce, amount: threshold });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    } else if (!triggerOnce) {
      controls.start('hidden');
    }
  }, [isInView, controls, triggerOnce]);

  return { ref, controls };
}

// =============================================================================
// useMouseGradient Hook
// Creates cursor-following gradient effect for premium UX
// =============================================================================

interface MousePosition {
  x: number;
  y: number;
}

export function useMouseGradient() {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return mousePosition;
}

// =============================================================================
// useParallax Hook
// Creates parallax scrolling effect
// =============================================================================

export function useParallax(speed: number = 0.5) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = (ref.current as HTMLElement).getBoundingClientRect();
        const scrollProgress = -rect.top / (rect.height + window.innerHeight);
        setOffset(scrollProgress * 100 * speed);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return { ref, offset };
}

// =============================================================================
// useMagneticButton Hook
// Creates magnetic/attraction effect on button hover
// =============================================================================

interface MagneticOptions {
  strength?: number;
  radius?: number;
}

export function useMagneticButton(options: MagneticOptions = {}) {
  const { strength = 0.8, radius = 150 } = options;
  const [isHovering, setIsHovering] = useState(false);
  const [magneticX, setMagneticX] = useState(0);
  const [magneticY, setMagneticY] = useState(0);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isHovering || !ref.current) return;

    const handleMouseMove = (event: MouseEvent) => {
      const button = ref.current;
      if (!button) return;

      const rect = button.getBoundingClientRect();
      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;

      const distanceX = event.clientX - buttonCenterX;
      const distanceY = event.clientY - buttonCenterY;
      const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

      if (distance < radius) {
        setMagneticX(distanceX * strength * 0.3);
        setMagneticY(distanceY * strength * 0.3);
      } else {
        setMagneticX(0);
        setMagneticY(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHovering, strength, radius]);

  return {
    ref,
    setIsHovering,
    magneticX,
    magneticY,
  };
}

// =============================================================================
// use3DMouseTracking Hook
// Tracks mouse position for 3D text rotation effects
// =============================================================================

interface MouseTracking3D {
  rotateX: number;
  rotateY: number;
}

export function use3DMouseTracking(
  maxRotation: number = 5,
  enabled: boolean = true
): MouseTracking3D {
  const [rotation, setRotation] = useState<MouseTracking3D>({
    rotateX: 0,
    rotateY: 0,
  });

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (event: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const percentX = (event.clientX - centerX) / centerX;
      const percentY = (event.clientY - centerY) / centerY;

      setRotation({
        rotateX: percentY * maxRotation,
        rotateY: percentX * maxRotation,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [maxRotation, enabled]);

  return rotation;
}

// =============================================================================
// useCountUp Hook
// Animates numbers counting up to a target value
// =============================================================================

export function useCountUp(
  target: number,
  duration: number = 2,
  start: number = 0,
  isVisible: boolean = true
) {
  const [count, setCount] = useState(start);
  const countRef = useRef(start);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible) return;

    const animate = (currentTime: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = currentTime;
      }

      const elapsed = currentTime - startTimeRef.current;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      // Easing function for smooth counting
      const easeOutQuad = 1 - (1 - progress) * (1 - progress);
      const currentValue = start + (target - start) * easeOutQuad;

      countRef.current = currentValue;
      setCount(Math.floor(currentValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(Math.floor(target));
      }
    };

    requestAnimationFrame(animate);

    return () => {
      startTimeRef.current = null;
    };
  }, [target, duration, start, isVisible]);

  return count;
}

// =============================================================================
// useScrollDirection Hook
// Detects scroll direction (up/down) for navbar animations
// =============================================================================

type ScrollDirection = 'up' | 'down' | null;

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>(null);
  const prevScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (Math.abs(currentScrollY - prevScrollY.current) < 5) {
        return;
      }

      setScrollDirection(currentScrollY > prevScrollY.current ? 'down' : 'up');
      prevScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollDirection;
}
