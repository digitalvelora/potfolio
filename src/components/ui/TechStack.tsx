'use client';

import { motion, Variants } from 'framer-motion';
import type { Technology } from '@/types/portfolio';

interface TechStackProps {
  technologies: Technology[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function TechStack({ technologies }: TechStackProps) {
  return (
    <motion.div
      variants={containerVariants as Variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6 lg:gap-4"
    >
      {technologies.map((tech) => (
        <motion.div
          key={tech.name}
          variants={cardVariants as Variants}
          whileHover={{
            scale: 1.08,
            boxShadow: `0 0 30px ${tech.color}25`,
          }}
          className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-3 py-5 backdrop-blur-xl transition-colors duration-300 hover:border-white/20"
        >
          {/* Bottom accent border */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[2px] opacity-40 transition-opacity duration-300 group-hover:opacity-100"
            style={{ backgroundColor: tech.color }}
          />

          {/* Glow on hover */}
          <div
            className="pointer-events-none absolute -bottom-10 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
            style={{ backgroundColor: tech.color }}
          />

          {/* Icon */}
          <span className="mb-2 text-2xl transition-transform duration-300 group-hover:scale-110">
            {tech.icon}
          </span>

          {/* Name */}
          <span className="text-xs font-semibold text-[#f0f0ff]/80 transition-colors duration-300 group-hover:text-[#f0f0ff]">
            {tech.name}
          </span>

          {/* Category badge */}
          <span className="mt-1.5 text-[9px] uppercase tracking-wider text-[#f0f0ff]/30">
            {tech.category}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}
