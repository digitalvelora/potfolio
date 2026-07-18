'use client';

import { useRef, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import type { WorkflowStep } from '@/types/portfolio';

interface WorkflowDiagramProps {
  steps: WorkflowStep[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const nodeVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function WorkflowDiagram({ steps }: WorkflowDiagramProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Animate dashed connections
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const paths = svg.querySelectorAll<SVGPathElement>('[data-flow-path]');
    paths.forEach((path, i) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.transition = `stroke-dashoffset 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${0.3 + i * 0.15}s`;
    });

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          paths.forEach((path) => {
            path.style.strokeDashoffset = '0';
          });
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(svg);
    return () => obs.disconnect();
  }, [steps]);

  const NODE_W = 180;
  const NODE_GAP = 60;
  const totalWidth = steps.length * NODE_W + (steps.length - 1) * NODE_GAP;

  return (
    <div
      ref={scrollRef}
      className="overflow-x-auto pb-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10"
    >
      <div className="relative min-w-max px-4" style={{ width: Math.max(totalWidth + 40, 0) }}>
        {/* SVG connections */}
        <svg
          ref={svgRef}
          className="pointer-events-none absolute inset-0"
          style={{ width: totalWidth + 40, height: 200 }}
          viewBox={`0 0 ${totalWidth + 40} 200`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#00f5ff" />
            </linearGradient>
          </defs>
          {steps.map((step, i) => {
            if (step.connections.length === 0) return null;
            const x1 = 20 + i * (NODE_W + NODE_GAP) + NODE_W;
            const y1 = 100;

            return step.connections.map((targetId) => {
              const targetIdx = steps.findIndex((s) => s.id === targetId);
              if (targetIdx === -1) return null;
              const x2 = 20 + targetIdx * (NODE_W + NODE_GAP);
              const y2 = 100;
              const mx = (x1 + x2) / 2;

              return (
                <path
                  key={`${step.id}-${targetId}`}
                  data-flow-path
                  d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`}
                  fill="none"
                  stroke="url(#flowGrad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              );
            });
          })}
        </svg>

        {/* Nodes */}
        <motion.div
          variants={containerVariants as Variants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="relative flex items-center gap-[60px] px-5 py-10"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.id}
              variants={nodeVariants as Variants}
              className="group relative flex w-[180px] shrink-0 flex-col items-center"
            >
              {/* Step number */}
              <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#f0f0ff]/30">
                Step {i + 1}
              </div>

              {/* Node card */}
              <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/8">
                {/* Pulse ring */}
                <div className="absolute -inset-1 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div
                    className="h-full w-full rounded-2xl animate-pulse"
                    style={{
                      background: `linear-gradient(135deg, transparent, rgba(139,92,246,0.1), transparent)`,
                    }}
                  />
                </div>

                {/* Icon */}
                <div className="relative mb-3 text-center text-3xl">{step.icon}</div>

                {/* Title */}
                <h4 className="relative mb-1 text-center text-sm font-bold text-[#f0f0ff]">
                  {step.title}
                </h4>

                {/* Description */}
                <p className="relative text-center text-xs leading-relaxed text-[#f0f0ff]/50">
                  {step.description}
                </p>
              </div>

              {/* Arrow indicator (not on last) */}
              {i < steps.length - 1 && (
                <div className="absolute -right-[38px] top-1/2 text-lg text-[#f0f0ff]/20">
                  →
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
