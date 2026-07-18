'use client';

import { motion, Variants } from 'framer-motion';
import type { Metric, MetricIcon } from '@/types/portfolio';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

interface MetricsDashboardProps {
  metrics: Metric[];
}

const iconMap: Record<MetricIcon, string> = {
  revenue: '💰',
  traffic: '📈',
  conversion: '🎯',
  ranking: '🏆',
  speed: '⚡',
  engagement: '🔥',
  leads: '🧲',
  roi: '📊',
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function MetricsDashboard({ metrics }: MetricsDashboardProps) {
  return (
    <motion.div
      variants={containerVariants as Variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
    >
      {metrics.map((metric) => (
        <motion.div
          key={metric.id}
          variants={cardVariants as Variants}
          whileHover={{
            scale: 1.02,
            boxShadow: `0 0 40px ${metric.color}20`,
          }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 transition-colors duration-300 hover:border-white/20"
        >
          {/* Colored top accent */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{ background: `linear-gradient(90deg, transparent, ${metric.color}, transparent)` }}
          />

          {/* Subtle glow on hover */}
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
            style={{ backgroundColor: metric.color }}
          />

          {/* Icon */}
          <div className="mb-3 text-3xl">{iconMap[metric.icon]}</div>

          {/* Value */}
          <div className="mb-1 text-3xl font-bold tracking-tight lg:text-4xl">
            <AnimatedCounter
              value={metric.value}
              suffix={metric.suffix}
              prefix={metric.prefix}
              color={metric.color}
            />
          </div>

          {/* Label */}
          <p className="text-sm text-[#f0f0ff]/60">{metric.label}</p>

          {/* Previous value comparison */}
          {metric.previousValue !== undefined && (
            <p className="mt-2 text-xs text-emerald">
              ↑ from {metric.previousValue}
              {metric.suffix}
            </p>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
}
