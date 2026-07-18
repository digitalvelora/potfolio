'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { use3DMouseTracking } from '@/hooks/useAnimations';
import Header from '@/components/ui/Header';
import LoadingScreen from '@/components/ui/LoadingScreen';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { projects } from '@/data/projects';
import CaseStudy from '@/components/ui/CaseStudy';
import { AnimatedText } from '@/components/AnimatedText';
import { StaggerContainer, FadeInOnScroll } from '@/components/ScrollTrigger';

const PortfolioUniverse = dynamic(
  () => import('@/components/three/PortfolioUniverse'),
  { ssr: false }
);

const services = [
  {
    title: 'Conversion Systems',
    description: 'Landing pages, funnels, and product paths tuned around measurable revenue movement.',
  },
  {
    title: 'Automation Layers',
    description: 'CRM, lead routing, reporting, and AI-assisted workflows that remove operational drag.',
  },
  {
    title: 'Growth Intelligence',
    description: 'SEO, analytics, and experiment loops that make every next decision sharper.',
  },
];

const processSteps = [
  'Audit the growth leaks',
  'Design the sharpest path',
  'Build the conversion engine',
  'Measure, learn, and compound',
];

const highlights = [
  { value: 42, suffix: '%', label: 'Avg. lift in qualified leads' },
  { value: 3.1, suffix: 'x', label: 'Pipeline visibility improvement' },
  { value: 28, suffix: 'd', label: 'Typical first launch window' },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const isLoaded = usePortfolioStore((s) => s.isLoaded);
  const viewMode = usePortfolioStore((s) => s.viewMode);
  const selectedProjectId = usePortfolioStore((s) => s.selectedProjectId);
  const unfreezeRotation = usePortfolioStore((s) => s.unfreezeRotation);
  const rotation = use3DMouseTracking(3, true);

  const selectedProject = projects.find((p) => p.id === selectedProjectId) || null;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-space-black text-star-white">
      <LoadingScreen isLoaded={isLoaded} />
      <Header />

      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_18%,rgba(34,211,238,0.11),transparent_31%),linear-gradient(180deg,rgba(9,9,11,0)_0%,#09090b_82%)]" />

      <section className="relative z-10 flex min-h-[82vh] items-center px-6 pb-16 pt-32">
        <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            style={{
              perspective: '1000px',
              rotateX: rotation.rotateX * 0.5,
              rotateY: rotation.rotateY * 0.5,
            }}
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-accent"
            >
              Digital Agency
            </motion.p>

            {/* Velora Wordmark with Cinematic Entrance */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-4xl text-7xl font-bold leading-[0.98] tracking-normal text-star-white md:text-8xl lg:text-9xl"
              style={{
                fontFamily: 'var(--font-display)',
                textShadow:
                  '0 8px 32px rgba(34, 211, 238, 0.1), 0 32px 64px rgba(34, 211, 238, 0.05)',
              }}
            >
              Velora
            </motion.h1>

            {/* Tagline with Staggered Character Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-7"
            >
              <AnimatedText
                text="We Build Digital Experiences That Accelerate Growth."
                as="p"
                className="text-xl font-semibold leading-8 text-star-white md:text-2xl"
                delay={0.8}
                stagger={0.03}
              />
            </motion.div>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
              className="mt-5 max-w-2xl text-base leading-8 text-[#a1a1aa] md:text-lg"
            >
              From high-converting websites to AI automation and growth systems, we help
              ambitious businesses scale faster with technology.
            </motion.p>

            {/* CTA Buttons with Staggered Animation */}
            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                staggerChildren: 0.12,
                delayChildren: 1.4,
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{
                  type: 'spring',
                  stiffness: 120,
                  damping: 20,
                }}
              >
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-cyan-accent px-6 text-sm font-bold text-[#071114] transition hover:bg-[#67e8f9] hover:shadow-lg hover:shadow-cyan-accent/30"
                >
                  Start Your Project
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{
                  type: 'spring',
                  stiffness: 120,
                  damping: 20,
                }}
              >
                <a
                  href="#portfolio-universe"
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-white/10 bg-white/3 px-6 text-sm font-semibold text-star-white backdrop-blur transition hover:border-cyan-accent/40 hover:bg-white/6 hover:shadow-lg hover:shadow-cyan-accent/10"
                >
                  View Our Work
                </a>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Stats Cards with Count-up Animation */}
          <StaggerContainer
            className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1"
            delay={1}
            staggerChildren={0.1}
          >
            {highlights.map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 8px 32px rgba(34, 211, 238, 0.1)',
                }}
                className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur transition-all"
              >
                <AnimatedCounter
                  value={item.value}
                  suffix={item.suffix}
                  duration={2}
                  color="#f0f0f5"
                />
                <div className="mt-2 text-sm leading-6 text-[#a1a1aa]">{item.label}</div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section
        id="portfolio-universe"
        className="relative z-10 min-h-screen overflow-hidden border-y border-white/6 bg-space-black"
      >
        <PortfolioUniverse />

        {isLoaded && viewMode === 'sphere' && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-between px-6 py-24 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="max-w-2xl"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-muted-gray">
                Interactive Project Universe
              </p>
              <h2
                className="text-3xl font-bold tracking-normal text-star-white md:text-5xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Select a signal. Open the system behind it.
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-gray/70"
            >
              <span className="inline-block h-px w-4 bg-muted-gray/30" />
              Drag to explore projects
              <span className="inline-block h-px w-4 bg-muted-gray/30" />
            </motion.p>
          </div>
        )}
      </section>

      <section className="relative z-10 px-6 py-24 md:py-32">
        <div className="mx-auto w-full max-w-6xl">
          <FadeInOnScroll className="mb-12 max-w-3xl" delay={0} duration={0.8}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-accent">
              What We Build
            </p>
            <h2
              className="text-4xl font-bold leading-tight tracking-normal text-star-white md:text-6xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Clean strategy, sharp execution, measurable momentum.
            </h2>
          </FadeInOnScroll>

          <StaggerContainer className="grid gap-4 md:grid-cols-3" staggerChildren={0.12}>
            {services.map((service, i) => (
              <motion.article
                key={service.title}
                custom={i}
                initial={{ opacity: 0, y: 40, rotateY: -8, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.23, 1, 0.32, 1],
                }}
                whileHover={{
                  scale: 1.03,
                  borderColor: 'rgba(34, 211, 238, 0.5)',
                  boxShadow: '0 24px 48px rgba(34, 211, 238, 0.08)',
                }}
                className="relative overflow-hidden rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-300 hover:bg-white/10"
                style={{ perspective: '1000px' }}
              >
                {/* Animated top bar */}
                <motion.div
                  className="mb-6 h-1 w-10 rounded-full bg-cyan-accent"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: (i + 1) * 0.12 }}
                />

                <h3 className="text-xl font-bold text-star-white">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#a1a1aa]">
                  {service.description}
                </p>
              </motion.article>
            ))}
          </StaggerContainer>

          {/* Process Timeline Section */}
          <div className="mt-20">
            <FadeInOnScroll className="mb-12 max-w-3xl" delay={0} duration={0.8}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-accent">
                Our Process
              </p>
              <h3
                className="text-3xl font-bold leading-tight tracking-normal text-star-white md:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                The roadmap to your growth.
              </h3>
            </FadeInOnScroll>

            <StaggerContainer className="grid gap-4 lg:grid-cols-4" staggerChildren={0.1}>
              {processSteps.map((step, index) => (
                <motion.div
                  key={step}
                  custom={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60, y: 30 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: '0 12px 24px rgba(34, 211, 238, 0.1)',
                  }}
                  className="relative overflow-hidden rounded-lg border border-white/8 bg-white/2 p-5 backdrop-blur transition-all"
                >
                  {/* Animated number fill */}
                  <motion.div
                    className="mb-5 text-sm font-bold text-cyan-accent"
                    initial={{ color: 'rgba(34, 211, 238, 0.3)' }}
                    whileInView={{ color: '#22d3ee' }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
                  >
                    0{index + 1}
                  </motion.div>
                  <div className="text-lg font-semibold text-star-white">{step}</div>

                  {/* Connecting line (visible on larger screens except last) */}
                  {index < processSteps.length - 1 && (
                    <motion.div
                      className="absolute -right-4 top-1/2 hidden h-px w-8 bg-gradient-to-r from-cyan-accent to-transparent lg:block"
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
                    />
                  )}
                </motion.div>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <section id="contact" className="relative z-10 px-6 pb-28">
        <FadeInOnScroll className="mx-auto w-full max-w-6xl" delay={0} duration={0.8}>
          <motion.div
            className="flex w-full flex-col gap-8 rounded-lg border border-cyan-accent/20 bg-gradient-to-br from-[#0d1114] to-space-black p-8 md:flex-row md:items-center md:justify-between md:p-10 overflow-hidden relative"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            whileHover={{
              borderColor: 'rgba(34, 211, 238, 0.4)',
              boxShadow: '0 24px 48px rgba(34, 211, 238, 0.1)',
            }}
            transition={{ duration: 0.8 }}
          >
            {/* Animated background glow */}
            <motion.div
              className="absolute inset-0 opacity-0 bg-radial-gradient pointer-events-none"
              animate={{
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-accent">
                Ready to Accelerate?
              </p>
              <motion.h2
                className="max-w-3xl text-3xl font-bold leading-tight tracking-normal text-star-white md:text-5xl"
                style={{ fontFamily: 'var(--font-display)' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Let&apos;s build something extraordinary together.
              </motion.h2>
            </div>

            <motion.div
              className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col relative z-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.a
                href="mailto:hello@velora.io?subject=Start%20a%20Project"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-cyan-accent px-6 text-sm font-bold text-[#071114] transition hover:bg-[#67e8f9] hover:shadow-lg hover:shadow-cyan-accent/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Project
              </motion.a>
              <motion.a
                href="mailto:hello@velora.io?subject=Discovery%20Call"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/10 px-6 text-sm font-semibold text-star-white transition hover:border-cyan-accent/40 hover:bg-white/5 hover:shadow-lg hover:shadow-cyan-accent/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book a Call
              </motion.a>
            </motion.div>
          </motion.div>
        </FadeInOnScroll>
      </section>

      {selectedProject && viewMode === 'caseStudy' && (
        <CaseStudy
          project={selectedProject}
          onClose={() => {
            unfreezeRotation();
          }}
        />
      )}
    </main>
  );
}
