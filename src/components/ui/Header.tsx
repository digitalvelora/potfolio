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
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Section intersection logic
      const sections = navItems.map(item => item.toLowerCase());
      let currentSection = '';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is somewhat near the top of the viewport
          if (rect.top <= 150 && rect.bottom >= 150) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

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
          ? 'border-b border-white/6 bg-space-black/60 backdrop-blur-xl py-3'
          : 'border-b border-white/3 bg-space-black/20 backdrop-blur-lg py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex flex-col items-center cursor-pointer"
        >
          <img src="/logo.svg" alt="Velora Logo" className="h-10 w-10 object-contain" />
          <span
            className="text-[11px] font-semibold tracking-widest uppercase text-star-white/80 mt-0.5"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Digital Velora
          </span>
        </motion.div>

        {/* Nav items */}
        <nav className="flex items-center gap-6 md:gap-10">
          {navItems.map((item) => {
            const id = item.toLowerCase();
            const isActive = activeSection === id;
            
            return (
              <motion.a
                key={item}
                href={`#${id}`}
                onClick={(e) => handleNavClick(e, id)}
                whileHover={{ y: -2 }}
                className={`relative text-[13px] font-medium transition-colors duration-300 ${
                  isActive ? 'text-star-white' : 'text-muted-gray hover:text-star-white'
                }`}
              >
                {item}
                {isActive && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute -bottom-2 left-0 right-0 h-[2px] bg-cyan-accent rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.a>
            );
          })}

          {/* Availability indicator */}
          <div className="hidden md:flex items-center gap-2 ml-4 pl-6 border-l border-white/10">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-emerald opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
            </span>
            <span className="text-[11px] font-semibold tracking-wide text-emerald/90 uppercase">Available</span>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
