'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/types/portfolio';

interface FocusedLabelProps {
  project: Project | null;
  position: { x: number; y: number };
}

export default function FocusedLabel({ project, position }: FocusedLabelProps) {
  return (
    <AnimatePresence mode="wait">
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -5, scale: 0.97 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="pointer-events-none fixed z-30"
          style={{
            left: position.x,
            top: position.y,
            transform: 'translate(-50%, -120%)',
          }}
        >
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl min-w-[200px]">
            {/* Animated glow border */}
            <div
              className="pointer-events-none absolute -inset-px rounded-xl opacity-60"
              style={{
                background: `conic-gradient(from 180deg, transparent 60%, ${project.color}40 75%, transparent 90%)`,
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                maskComposite: 'exclude',
                WebkitMaskComposite: 'xor',
                padding: '1px',
                animation: 'spin 4s linear infinite',
              }}
            />

            {/* Top colored accent */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px]"
              style={{
                background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
              }}
            />

            {/* Category */}
            <span
              className="mb-1.5 inline-block text-[10px] font-semibold uppercase tracking-widest"
              style={{ color: project.color }}
            >
              {project.category}
            </span>

            {/* Title */}
            <h4 className="mb-1 text-sm font-bold text-[#f0f0ff]">{project.title}</h4>

            {/* Result */}
            <p className="mb-3 text-xs text-[#f0f0ff]/50">
              {project.resultMetric}:{' '}
              <span className="font-semibold" style={{ color: project.color }}>
                {project.resultValue}
              </span>
            </p>

            {/* CTA */}
            <span
              className="text-[11px] font-medium transition-colors duration-200"
              style={{ color: `${project.color}cc` }}
            >
              View Project →
            </span>
          </div>

          {/* CSS for spinning gradient */}
          <style jsx>{`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
