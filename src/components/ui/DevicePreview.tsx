'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, Variants } from 'framer-motion';

interface DevicePreviewProps {
  projectTitle: string;
}

interface TiltState {
  rotateX: number;
  rotateY: number;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const deviceVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function DeviceFrame({
  type,
  projectTitle,
}: {
  type: 'desktop' | 'tablet' | 'phone';
  projectTitle: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltState>({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = frameRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ rotateX: -y * 10, rotateY: x * 10 });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  const dimensions: Record<string, { width: string; aspect: string; bezel: string }> = {
    desktop: { width: 'w-full max-w-[520px]', aspect: 'aspect-[16/10]', bezel: 'p-3 pt-8' },
    tablet: { width: 'w-full max-w-[300px]', aspect: 'aspect-[4/3]', bezel: 'p-4 pt-7' },
    phone: { width: 'w-full max-w-[160px]', aspect: 'aspect-[9/19.5]', bezel: 'p-2 pt-6' },
  };

  const cfg = dimensions[type];

  return (
    <motion.div
      ref={frameRef}
      variants={deviceVariants as Variants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${cfg.width} mx-auto`}
      style={{
        perspective: '800px',
      }}
    >
      <motion.div
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Device body */}
        <div
          className={`relative overflow-hidden rounded-2xl border border-white/15 bg-[#1a1a2e] ${cfg.bezel}`}
        >
          {/* Top bar / notch */}
          {type === 'desktop' && (
            <div className="absolute top-0 left-0 right-0 flex h-7 items-center gap-1.5 rounded-t-2xl bg-[#12121f] px-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <div className="ml-3 flex-1 rounded-md bg-white/5 px-2 py-0.5 text-center">
                <span className="text-[9px] text-[#f0f0ff]/30 truncate">{projectTitle}</span>
              </div>
            </div>
          )}
          {type === 'tablet' && (
            <div className="absolute top-2 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-white/10" />
          )}
          {type === 'phone' && (
            <div className="absolute top-2 left-1/2 h-4 w-20 -translate-x-1/2 rounded-full bg-[#12121f] flex items-center justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            </div>
          )}

          {/* Screen content — gradient placeholder */}
          <div className={`${cfg.aspect} relative overflow-hidden rounded-lg bg-[#0d0d1a]`}>
            {/* Gradient placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#8b5cf6]/20 via-[#0d0d1a] to-[#00f5ff]/20" />
            {/* Grid lines */}
            <div className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
                `,
                backgroundSize: '24px 24px',
              }}
            />
            {/* Fake UI elements */}
            <div className="absolute top-4 left-4 right-4 space-y-3">
              <div className="h-2 w-1/3 rounded bg-white/10" />
              <div className="h-1.5 w-2/3 rounded bg-white/5" />
              <div className="h-1.5 w-1/2 rounded bg-white/5" />
            </div>
            {/* Glass reflection */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent" />
          </div>

          {/* Bottom home indicator (phone only) */}
          {type === 'phone' && (
            <div className="mt-2 flex justify-center">
              <div className="h-1 w-10 rounded-full bg-white/15" />
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function DevicePreview({ projectTitle }: DevicePreviewProps) {
  return (
    <motion.div
      variants={containerVariants as Variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="flex flex-col items-center gap-8 lg:flex-row lg:items-end lg:justify-center lg:gap-10"
    >
      <DeviceFrame type="phone" projectTitle={projectTitle} />
      <DeviceFrame type="desktop" projectTitle={projectTitle} />
      <DeviceFrame type="tablet" projectTitle={projectTitle} />
    </motion.div>
  );
}
