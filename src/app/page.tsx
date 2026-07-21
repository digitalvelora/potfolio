'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { use3DMouseTracking } from '@/hooks/useAnimations';
import Header from '@/components/ui/Header';
import LoadingScreen from '@/components/ui/LoadingScreen';
import { projects } from '@/data/projects';
import ProjectShowcase from '@/components/ui/ProjectShowcase';
import { StaggerContainer, FadeInOnScroll } from '@/components/ScrollTrigger';

const PortfolioUniverse = dynamic(
  () => import('@/components/three/PortfolioUniverse'),
  { ssr: false }
);

const whoWeHelp = [
  {
    title: 'Startups',
    description: 'Helping founders launch quickly with scalable websites and digital systems.',
  },
  {
    title: 'Local Businesses',
    description: 'Helping businesses attract more customers through modern online experiences.',
  },
  {
    title: 'Restaurants',
    description: 'Online menus, ordering systems, booking solutions, and customer engagement.',
  },
  {
    title: 'Doctors & Clinics',
    description: 'Professional websites, appointment flows, and patient communication.',
  },
  {
    title: 'Coaches & Consultants',
    description: 'Personal brands, lead funnels, and automated client onboarding.',
  },
];

const services = [
  {
    title: 'Website Development',
    description: 'Beautiful, fast, responsive websites designed to build trust and convert visitors into customers.',
  },
  {
    title: 'WhatsApp Automation',
    description: 'Automated replies, lead qualification, reminders, follow-ups, and customer communication.',
  },
  {
    title: 'Business Automation',
    description: 'Workflow automation, CRM integrations, lead management, internal processes, and operational efficiency.',
  },
];

const processSteps = [
  'Understand Your Business',
  'Plan the Right Solution',
  'Design & Build',
  'Launch, Optimize & Scale',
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

      {/* HERO SECTION */}
      <section className="relative z-10 flex min-h-screen items-center px-6 pt-24 pb-16 justify-center text-center">
        <div className="mx-auto w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            style={{
              perspective: '1000px',
              rotateX: rotation.rotateX * 0.5,
              rotateY: rotation.rotateY * 0.5,
            }}
            className="flex flex-col items-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="mb-8 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-accent"
            >
              Digital Agency
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-5xl text-5xl font-bold leading-[1.1] tracking-tight text-star-white md:text-7xl lg:text-8xl"
              style={{
                fontFamily: 'var(--font-display)',
                textShadow:
                  '0 8px 32px rgba(34, 211, 238, 0.1), 0 32px 64px rgba(34, 211, 238, 0.05)',
              }}
            >
              We Build Digital Experiences That Drive Real Business Growth.
            </motion.h1>

            {/* Sub Heading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
              className="mt-8 max-w-3xl text-base leading-8 text-[#a1a1aa] md:text-xl"
            >
              We help local businesses and ambitious startups generate more leads, automate repetitive work, and build a stronger online presence through modern websites and intelligent automation.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="mt-12 flex flex-col gap-4 sm:flex-row justify-center"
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
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              >
                <a
                  href="#contact"
                  className="inline-flex h-14 items-center justify-center rounded-xl bg-cyan-accent px-8 text-sm font-bold text-[#071114] transition hover:bg-[#67e8f9] hover:shadow-lg hover:shadow-cyan-accent/30"
                >
                  Start Your Project
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              >
                <a
                  href="#work"
                  className="inline-flex h-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-8 text-sm font-semibold text-star-white backdrop-blur transition hover:border-cyan-accent/40 hover:bg-white/10 hover:shadow-lg hover:shadow-cyan-accent/10"
                >
                  View Our Work
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PROJECT SECTION */}
      <section
        id="work"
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
                Explore our featured work.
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

      {/* ABOUT SECTION */}
      <section id="about" className="relative z-10 px-6 py-32 md:py-40">
        <div className="mx-auto w-full max-w-4xl text-center">
          <FadeInOnScroll delay={0} duration={0.8}>
            <h2
              className="text-4xl font-bold leading-tight tracking-tight text-star-white md:text-6xl mb-12"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Built for Businesses That Want to Grow Smarter.
            </h2>
            <div className="space-y-8 text-lg md:text-2xl text-muted-gray leading-relaxed font-light">
              <p>
                Velora helps businesses move faster by combining high-performance websites with practical automation.
              </p>
              <p>
                Instead of adding more manual work, we build systems that generate leads, automate communication, and improve customer experience.
              </p>
              <p className="text-star-white font-medium">
                Whether you&apos;re launching a startup or scaling a local business, our goal is simple:<br/>
                <span className="text-cyan-accent">Help you save time, look more professional, and convert more visitors into customers.</span>
              </p>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* WHO WE HELP */}
      <section className="relative z-10 px-6 pb-24 md:pb-32 bg-[linear-gradient(180deg,rgba(9,9,11,0)_0%,rgba(34,211,238,0.03)_100%)]">
        <div className="mx-auto w-full max-w-6xl">
          <FadeInOnScroll className="mb-16 max-w-3xl" delay={0} duration={0.8}>
            <h2
              className="text-4xl font-bold leading-tight tracking-normal text-star-white md:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Who We Work With
            </h2>
          </FadeInOnScroll>

          <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" staggerChildren={0.12}>
            {whoWeHelp.map((item, i) => (
              <motion.article
                key={item.title}
                custom={i}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.05)' }}
                className="relative overflow-hidden rounded-2xl border border-white/5 bg-white/3 p-8 backdrop-blur-md transition-all duration-300"
              >
                <h3 className="text-2xl font-semibold text-star-white mb-4">{item.title}</h3>
                <p className="text-base leading-7 text-muted-gray">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative z-10 px-6 py-24 md:py-32">
        <div className="mx-auto w-full max-w-6xl">
          <FadeInOnScroll className="mb-16 max-w-3xl" delay={0} duration={0.8}>
            <h2
              className="text-4xl font-bold leading-tight tracking-normal text-star-white md:text-5xl mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              What We Build
            </h2>
            <p className="text-xl text-muted-gray">
              Practical digital systems designed to help businesses grow.
            </p>
          </FadeInOnScroll>

          <StaggerContainer className="grid gap-6 md:grid-cols-3" staggerChildren={0.15}>
            {services.map((service, i) => (
              <motion.article
                key={service.title}
                custom={i}
                initial={{ opacity: 0, y: 40, rotateY: -8, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.23, 1, 0.32, 1],
                }}
                whileHover={{
                  scale: 1.03,
                  borderColor: 'rgba(34, 211, 238, 0.4)',
                  boxShadow: '0 24px 48px rgba(34, 211, 238, 0.08)',
                }}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d1114] p-8 backdrop-blur transition-all duration-300 hover:bg-[#11171a]"
                style={{ perspective: '1000px' }}
              >
                <div>
                  <motion.div
                    className="mb-8 h-1.5 w-12 rounded-full bg-cyan-accent"
                    initial={{ scaleX: 0, originX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, delay: (i + 1) * 0.12 }}
                  />
                  <h3 className="text-2xl font-bold text-star-white mb-4">{service.title}</h3>
                  <p className="text-base leading-7 text-[#a1a1aa]">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </StaggerContainer>

          {/* Process Timeline Section */}
          <div className="mt-32">
            <FadeInOnScroll className="mb-16 max-w-3xl" delay={0} duration={0.8}>
              <h3
                className="text-3xl font-bold leading-tight tracking-normal text-star-white md:text-5xl mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Our Process
              </h3>
              <p className="text-xl text-muted-gray">
                A simple roadmap from idea to growth.
              </p>
            </FadeInOnScroll>

            <StaggerContainer className="grid gap-4 lg:grid-cols-4" staggerChildren={0.1}>
              {processSteps.map((step, index) => (
                <motion.div
                  key={step}
                  custom={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40, y: 30 }}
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
                  className="relative overflow-hidden rounded-xl border border-white/8 bg-white/2 p-6 backdrop-blur transition-all"
                >
                  {/* Animated number fill */}
                  <motion.div
                    className="mb-6 text-3xl font-bold text-cyan-accent opacity-50"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.5 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    0{index + 1}
                  </motion.div>
                  <div className="text-xl font-semibold text-star-white">{step}</div>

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

      {/* CONTACT SECTION */}
      <section id="contact" className="relative z-10 px-6 pb-24 md:pb-32">
        <FadeInOnScroll className="mx-auto w-full max-w-6xl" delay={0} duration={0.8}>
          <motion.div
            className="flex w-full flex-col gap-10 rounded-2xl border border-cyan-accent/20 bg-gradient-to-br from-[#0d1114] to-space-black p-10 md:flex-row md:items-center md:justify-between md:p-16 overflow-hidden relative"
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
              className="absolute inset-0 opacity-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.1),transparent)] pointer-events-none"
              animate={{
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10 max-w-2xl">
              <motion.h2
                className="text-4xl font-bold leading-tight tracking-normal text-star-white md:text-6xl mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Let&apos;s Build Something Great Together.
              </motion.h2>
              <motion.p
                className="text-lg text-muted-gray leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Whether you need a modern website, WhatsApp automation, or complete business automation, we&apos;d love to hear about your project.
              </motion.p>
            </div>

            <motion.div
              className="flex shrink-0 flex-col gap-4 sm:flex-row md:flex-col relative z-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.a
                href="mailto:contact@digitalvelora.in?subject=Start%20a%20Project"
                className="inline-flex h-14 items-center justify-center rounded-xl bg-cyan-accent px-8 text-sm font-bold text-[#071114] transition hover:bg-[#67e8f9] hover:shadow-lg hover:shadow-cyan-accent/30 whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Project
              </motion.a>
              <motion.a
                href="mailto:contact@digitalvelora.in?subject=Inquiry"
                className="inline-flex h-14 items-center justify-center rounded-xl border border-white/10 px-8 text-sm font-semibold text-star-white transition hover:border-cyan-accent/40 hover:bg-white/5 hover:shadow-lg hover:shadow-cyan-accent/10 whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Email Us
              </motion.a>
            </motion.div>
          </motion.div>
        </FadeInOnScroll>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 bg-[#09090b] px-6 py-12 md:py-16 text-center md:text-left">
        <div className="mx-auto w-full max-w-6xl flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          <div className="max-w-xs">
            <div className="flex items-center justify-center md:justify-start gap-2.5 mb-4">
              <img src="/logo.svg" alt="Velora Logo" className="h-8 w-auto object-contain" />
              <span
                className="text-2xl font-bold tracking-tight text-star-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Digital Velora
              </span>
            </div>
            <p className="text-sm text-muted-gray leading-relaxed mb-6">
              Building websites and automation that help businesses grow smarter.
            </p>
            <a href="mailto:contact@digitalvelora.in" className="text-sm font-medium text-cyan-accent hover:underline">
              contact@digitalvelora.in
            </a>
          </div>
          
          <nav className="flex flex-col gap-3 text-sm font-medium text-star-white/70">
            <span className="text-xs uppercase tracking-widest text-muted-gray/50 mb-2 font-bold">Navigation</span>
            <a href="#work" className="hover:text-cyan-accent transition-colors">Work</a>
            <a href="#about" className="hover:text-cyan-accent transition-colors">About</a>
            <a href="#contact" className="hover:text-cyan-accent transition-colors">Contact</a>
          </nav>
        </div>
        
        <div className="mx-auto w-full max-w-6xl mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-gray/50">
          <p>© 2026 Velora. All rights reserved.</p>
        </div>
      </footer>

      {selectedProject && viewMode === 'caseStudy' && (
        <ProjectShowcase
          project={selectedProject}
          onClose={() => {
            unfreezeRotation();
          }}
        />
      )}
    </main>
  );
}
