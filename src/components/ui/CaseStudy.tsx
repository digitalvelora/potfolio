'use client';

import { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '@/types/portfolio';
import MetricsDashboard from '@/components/ui/MetricsDashboard';
import DevicePreview from '@/components/ui/DevicePreview';
import Timeline from '@/components/ui/Timeline';
import SEOGraphs from '@/components/ui/SEOGraphs';
import WorkflowDiagram from '@/components/ui/WorkflowDiagram';
import TechStack from '@/components/ui/TechStack';
import ClientFeedback from '@/components/ui/ClientFeedback';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyProps {
  project: Project;
  onClose: () => void;
}

function SectionHeader({
  title,
  color = '#00f5ff',
}: {
  title: string;
  color?: string;
}) {
  return (
    <div className="mb-10">
      <div
        className="mb-3 h-1 w-12 rounded-full"
        style={{ backgroundColor: color }}
      />
      <h3 className="text-3xl font-bold text-[#f0f0ff]">{title}</h3>
    </div>
  );
}

export default function CaseStudy({ project, onClose }: CaseStudyProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const triggerInstances = useRef<ScrollTrigger[]>([]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Register ScrollTrigger scroller
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // Small delay to let the DOM settle
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      clearTimeout(timer);
      // Kill all ScrollTrigger instances on unmount
      triggerInstances.current.forEach((st) => st.kill());
      triggerInstances.current = [];
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const cs = project.caseStudy;

  return (
    <AnimatePresence>
      <motion.div
        key="case-study-overlay"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed inset-0 z-40 overflow-hidden"
      >
        <div
          ref={scrollContainerRef}
          className="h-full overflow-y-auto scroll-smooth bg-[#0a0a0f]"
          style={{ scrollBehavior: 'smooth' }}
        >
          {/* ============================================================ */}
          {/* HERO SECTION */}
          {/* ============================================================ */}
          <section className="relative flex min-h-[70vh] items-end overflow-hidden">
            {/* Background gradient */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at 50% 30%, ${project.color}15, transparent 60%), linear-gradient(to bottom, transparent 50%, #0a0a0f)`,
              }}
            />

            {/* Animated grid pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-5"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(240,240,255,0.5) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(240,240,255,0.5) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
              }}
            />

            <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32">
              {/* Category badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <span
                  className="inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
                  style={{
                    backgroundColor: `${project.color}20`,
                    color: project.color,
                    border: `1px solid ${project.color}40`,
                  }}
                >
                  {project.category}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                className="mt-6 text-5xl font-bold leading-tight text-[#f0f0ff] lg:text-7xl"
              >
                {project.title}
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="mt-4 max-w-2xl text-lg text-[#f0f0ff]/60 lg:text-xl"
              >
                {cs.heroTagline}
              </motion.p>

              {/* Result highlight */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-xl"
              >
                <span className="text-sm text-[#f0f0ff]/50">{project.resultMetric}</span>
                <span
                  className="text-2xl font-bold"
                  style={{ color: project.color }}
                >
                  {project.resultValue}
                </span>
              </motion.div>
            </div>
          </section>

          {/* ============================================================ */}
          {/* METRICS DASHBOARD */}
          {/* ============================================================ */}
          <section className="py-20">
            <div className="mx-auto max-w-6xl px-6">
              <SectionHeader title="Key Metrics" color={project.color} />
              <MetricsDashboard metrics={cs.metrics} />
            </div>
          </section>

          {/* ============================================================ */}
          {/* DEVICE PREVIEW */}
          {/* ============================================================ */}
          <section className="py-20">
            <div className="mx-auto max-w-6xl px-6">
              <SectionHeader title="Live Preview" color="#8b5cf6" />
              <DevicePreview url={cs.websiteUrl} projectTitle={project.title} />
            </div>
          </section>

          {/* ============================================================ */}
          {/* TIMELINE */}
          {/* ============================================================ */}
          <section className="py-20">
            <div className="mx-auto max-w-6xl px-6">
              <SectionHeader title="Project Timeline" color="#00f5ff" />
              <Timeline events={cs.timeline} />
            </div>
          </section>

          {/* ============================================================ */}
          {/* SEO GRAPHS */}
          {/* ============================================================ */}
          <section className="py-20">
            <div className="mx-auto max-w-6xl px-6">
              <SectionHeader title="SEO & Growth Analytics" color="#ec4899" />
              <SEOGraphs data={cs.seoData} />
            </div>
          </section>

          {/* ============================================================ */}
          {/* WORKFLOW DIAGRAM */}
          {/* ============================================================ */}
          <section className="py-20">
            <div className="mx-auto max-w-6xl px-6">
              <SectionHeader title="Automation Workflow" color="#8b5cf6" />
              <WorkflowDiagram steps={cs.automationWorkflow} />
            </div>
          </section>

          {/* ============================================================ */}
          {/* TECH STACK */}
          {/* ============================================================ */}
          <section className="py-20">
            <div className="mx-auto max-w-6xl px-6">
              <SectionHeader title="Technology Stack" color="#00f5ff" />
              <TechStack technologies={cs.technologies} />
            </div>
          </section>

          {/* ============================================================ */}
          {/* CLIENT FEEDBACK */}
          {/* ============================================================ */}
          <section className="py-20 pb-32">
            <div className="mx-auto max-w-6xl px-6">
              <SectionHeader title="Client Feedback" color="#ec4899" />
              <ClientFeedback testimonial={cs.testimonial} />
            </div>
          </section>
        </div>

        {/* ============================================================ */}
        {/* BACK BUTTON */}
        {/* ============================================================ */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          onClick={onClose}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-[#f0f0ff] backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
        >
          <span>←</span>
          <span>Back to Universe</span>
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
}
