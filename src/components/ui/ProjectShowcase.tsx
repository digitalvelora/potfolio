'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/types/portfolio';
import { AnimatedText } from '@/components/AnimatedText';
import { FadeInOnScroll } from '@/components/ScrollTrigger';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

function DeviceMockup({ url, title, color }: { url: string; title: string; color: string }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isLoaded) setHasError(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, [isLoaded]);

  return (
    <div className="relative w-full max-w-2xl aspect-[16/10] mx-auto perspective-[1200px]">
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full h-full preserve-3d"
      >
        {/* Glow */}
        <div 
          className="absolute inset-0 translate-y-8 scale-95 blur-3xl opacity-30 pointer-events-none"
          style={{ backgroundColor: color }}
        />
        
        {/* Desktop Frame */}
        <div className="relative w-full h-full rounded-2xl border border-white/10 bg-[#0c0c0f] shadow-2xl overflow-hidden backdrop-blur-md p-3 pt-8 z-20 transition-transform hover:scale-[1.02] duration-500">
          <div className="absolute top-0 left-0 right-0 flex h-7 items-center gap-1.5 rounded-t-2xl bg-[#12121f] px-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          
          <div className="relative w-full h-full rounded-lg overflow-hidden bg-[#0d0d1a]">
            <AnimatePresence mode="wait">
              {hasError ? (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-space-black p-4 text-center z-20"
                >
                  <span className="text-4xl mb-4">🌐</span>
                  <p className="text-sm font-semibold text-star-white mb-2 uppercase tracking-wider">Preview unavailable</p>
                  <p className="text-xs text-muted-gray mb-6">This website prevents embedded previews.</p>
                  <a 
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-space-black px-6 py-3 rounded-lg hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    style={{ backgroundColor: color }}
                  >
                    Open Live Website &rarr;
                  </a>
                </motion.div>
              ) : (
                <>
                  {!isLoaded && (
                    <motion.div
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-white/5 to-transparent"
                    >
                      <div className="h-full w-[200%] animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent absolute inset-0" />
                    </motion.div>
                  )}
                  <iframe
                    src={url}
                    title={title}
                    loading="lazy"
                    onLoad={() => setIsLoaded(true)}
                    onError={() => setHasError(true)}
                    className="absolute top-0 left-0 border-none bg-white w-[200%] h-[200%] scale-[0.5] origin-top-left"
                  />
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Tablet mock behind */}
        <div className="absolute -right-8 -bottom-8 w-1/3 aspect-[4/3] rounded-2xl border border-white/10 bg-[#0c0c0f] shadow-2xl p-3 z-10 hidden md:block opacity-70 blur-[2px] transition-all hover:blur-none hover:opacity-100 hover:-translate-y-4 hover:translate-x-2 duration-500">
          <div className="absolute top-2 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-white/10" />
          <div className="w-full h-full bg-white/5 rounded-lg border border-white/5" />
        </div>
        
        {/* Phone mock in front */}
        <div className="absolute -left-6 -bottom-6 w-1/5 aspect-[9/19.5] rounded-[1.5rem] border border-white/20 bg-[#0c0c0f] shadow-2xl p-2 z-30 hidden md:block transition-transform hover:-translate-y-2 hover:-translate-x-2 duration-500">
          <div className="absolute top-2 left-1/2 h-3 w-12 -translate-x-1/2 rounded-full bg-[#12121f] z-40" />
          <div className="relative w-full h-full bg-[#0d0d1a] rounded-xl border border-white/5 overflow-hidden">
            <AnimatePresence mode="wait">
              {hasError ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-space-black p-2 text-center z-20"
                >
                  <span className="text-lg">🌐</span>
                </motion.div>
              ) : (
                <>
                  {!isLoaded && (
                    <motion.div
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-white/5 to-transparent"
                    >
                      <div className="h-full w-[200%] animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent absolute inset-0" />
                    </motion.div>
                  )}
                  <iframe
                    src={url}
                    title={`${title} - Mobile Preview`}
                    loading="lazy"
                    className="absolute top-0 left-0 border-none bg-white w-[300%] h-[300%] scale-[0.3333] origin-top-left pointer-events-none"
                  />
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProjectSection({ project }: { project: Project }) {
  return (
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center h-full">
      
      {/* Content Side */}
      <div className="flex flex-col z-10">
        <FadeInOnScroll delay={0.1}>
          <div 
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: project.color }} />
            <span className="text-[11px] font-semibold tracking-widest uppercase text-star-white">{project.category}</span>
          </div>
          
          <AnimatedText 
            text={project.title}
            as="h2"
            className="text-5xl md:text-7xl font-bold tracking-tight text-star-white mb-6"
          />
          
          <p className="text-lg text-muted-gray leading-relaxed mb-8 max-w-xl">
            {project.description}
          </p>
          
          {/* Statistics Grid */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            {project.statistics.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex flex-col p-4 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm relative overflow-hidden group"
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ backgroundColor: project.color }}
                />
                <div className="relative z-10 flex items-baseline gap-1 mb-1">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    duration={1.5}
                    color={project.color}
                  />
                </div>
                <div className="relative z-10 text-xs text-star-white/60 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
          
          <ul className="space-y-4 mb-10">
            {project.features.map((feature, i) => (
              <motion.li 
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3 text-sm text-star-white/90"
              >
                <svg className="w-5 h-5 flex-shrink-0" style={{ color: project.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </motion.li>
            ))}
          </ul>
          
          <div className="flex items-center gap-4">
            <a 
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-sm font-bold text-space-black transition-all hover:scale-105 active:scale-95 shadow-lg hover:brightness-110"
              style={{ backgroundColor: project.color, boxShadow: `0 10px 30px -10px ${project.color}` }}
            >
              Visit Live Site &rarr;
            </a>
          </div>
        </FadeInOnScroll>
      </div>
      
      {/* Mockup Side */}
      <div className="relative">
        <FadeInOnScroll delay={0.2} duration={1}>
          <DeviceMockup url={project.url} title={project.title} color={project.color} />
        </FadeInOnScroll>
      </div>
      
    </div>
  );
}

interface ProjectShowcaseProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectShowcase({ project, onClose }: ProjectShowcaseProps) {
  useEffect(() => {
    // Lock body scroll when showcase is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-space-black/90 backdrop-blur-xl overflow-y-auto"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(9,9,11,1)_100%)] pointer-events-none z-0" />
      
      {/* Back Button */}
      <button
        onClick={onClose}
        className="fixed top-8 left-8 z-50 flex items-center gap-2 px-4 py-2 text-sm font-medium text-star-white/70 hover:text-star-white transition-colors group bg-white/5 hover:bg-white/10 rounded-full border border-white/10 backdrop-blur-md"
      >
        <svg 
          className="w-4 h-4 transition-transform group-hover:-translate-x-1" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Projects
      </button>

      <div className="relative z-10 w-full min-h-screen py-24 flex items-center">
        <ProjectSection project={project} />
      </div>
    </motion.div>
  );
}
