'use client';

import { motion } from 'framer-motion';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { useScrollDirection } from '@/hooks/useAnimations';
import { useState, useEffect } from 'react';

const navItems = ['Work', 'About', 'Contact'];

export default function Header() {
  const viewMode = usePortfolioStore((s) => s.viewMode);
  const scrollDirection = useScrollDirection();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide when in case study view
  if (viewMode === 'caseStudy') return null;

  return (
    <motion.header
      animate={{
        y: scrollDirection === 'down' ? -100 : 0,
        opacity: scrollDirection === 'down' ? 0 : 1,
      }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/6 bg-space-black/40 backdrop-blur-xl'
          : 'border-b border-white/3 bg-space-black/20 backdrop-blur-lg'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <motion.span
          whileHover={{ scale: 1.05 }}
          className="text-lg font-semibold tracking-tight cursor-pointer"
          style={{
            fontFamily: 'var(--font-display)',
            color: '#f0f0f5',
          }}
        >
          Velora
        </motion.span>

        {/* Nav items */}
        <nav className="flex items-center gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ y: -2 }}
              className="relative text-[13px] font-medium text-muted-gray transition-colors duration-300 hover:text-star-white"
            >
              {item}
              <motion.span
                layoutId="underline"
                className="absolute left-0 right-0 bottom-0 h-px bg-cyan-accent"
                initial={{ scaleX: 0, originX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}

          {/* Availability indicator */}
          <div className="flex items-center gap-2 ml-4 pl-4 border-l border-white/10">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-emerald opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
            </span>
            <span className="text-[11px] font-medium text-emerald/80">Available</span>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
