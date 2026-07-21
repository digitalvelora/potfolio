'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

interface LoadingScreenProps {
  isLoaded: boolean;
}

const typingTexts = [
  'Preparing workspace...',
  'Loading projects...',
  'Finalizing...',
];

export default function LoadingScreen({ isLoaded }: LoadingScreenProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [typingText, setTypingText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const animationRan = useRef(false);

  // Simulated progress
  useEffect(() => {
    if (isLoaded) {
      setTimeout(() => setProgress(100), 0);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev;
        const increment = Math.random() * 15 + 5;
        return Math.min(prev + increment, 90);
      });
    }, 250);

    return () => clearInterval(interval);
  }, [isLoaded]);

  // Typing effect
  useEffect(() => {
    const text = typingTexts[textIndex];
    let charIndex = 0;
    setTimeout(() => setTypingText(''), 0);

    const interval = setInterval(() => {
      if (charIndex <= text.length) {
        setTypingText(text.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setTextIndex((prev) => (prev + 1) % typingTexts.length);
        }, 1000);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [textIndex]);

  // Clean exit
  const runExit = useCallback(() => {
    if (animationRan.current) return;
    animationRan.current = true;

    const tl = gsap.timeline({
      onComplete: () => setIsVisible(false),
    });

    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
        }
      );
    }
  }, []);

  useEffect(() => {
    if (isLoaded && progress >= 100) {
      const timer = setTimeout(runExit, 300);
      return () => clearTimeout(timer);
    }
  }, [isLoaded, progress, runExit]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={overlayRef}
          key="loading-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-space-black"
        >
          {/* Logo */}
          <div ref={logoRef} className="relative mb-10">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              <img src="/logo.svg" alt="Velora Logo" className="h-16 w-auto mb-4 object-contain" />
              <h1
                className="text-3xl font-semibold lg:text-4xl tracking-tight"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#f0f0f5',
                }}
              >
                Digital Velora
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="mt-2 text-center text-[11px] tracking-[0.25em] text-muted-gray uppercase"
            >
              Digital Growth Studio
            </motion.p>
          </div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="relative mb-5 h-px overflow-hidden rounded-full bg-white/6"
            style={{ width: 200 }}
          >
            <div
              className="h-full rounded-full transition-all duration-400 ease-out"
              style={{
                width: `${progress}%`,
                background: '#22d3ee',
              }}
            />
          </motion.div>

          {/* Typing text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-1 text-xs text-muted-gray/60"
          >
            <span>{typingText}</span>
            <span className="inline-block h-3.5 w-px animate-pulse bg-cyan-accent/40" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
