'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { TimelineEvent } from '@/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface TimelineProps {
  events: TimelineEvent[];
}

const typeColorMap: Record<TimelineEvent['type'], string> = {
  milestone: '#8b5cf6',
  launch: '#00f5ff',
  optimization: '#ec4899',
  result: '#10b981',
};

const typeLabelMap: Record<TimelineEvent['type'], string> = {
  milestone: 'Milestone',
  launch: 'Launch',
  optimization: 'Optimization',
  result: 'Result',
};

export default function Timeline({ events }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    const ctx = gsap.context(() => {
      // Animate connecting line drawing
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: 0.5,
          },
        }
      );

      // Animate each event card
      const cards = container.querySelectorAll('[data-timeline-card]');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.05,
          }
        );
      });

      // Animate dots
      const dots = container.querySelectorAll('[data-timeline-dot]');
      dots.forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.5,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: dot,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [events]);

  return (
    <div ref={containerRef} className="relative">
      {/* Connecting line */}
      <div
        ref={lineRef}
        className="absolute left-[19px] top-0 bottom-0 w-[2px] origin-top lg:left-1/2 lg:-translate-x-1/2"
        style={{
          background: 'linear-gradient(to bottom, #8b5cf6, #00f5ff, #ec4899, #10b981)',
        }}
      />

      <div className="relative space-y-10 lg:space-y-12">
        {events.map((event, index) => {
          const color = typeColorMap[event.type];
          const isRight = index % 2 === 0;

          return (
            <div
              key={event.id}
              data-timeline-card
              className={`relative flex items-start gap-6 lg:gap-0 ${
                isRight ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Dot */}
              <div
                data-timeline-dot
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 lg:absolute lg:left-1/2 lg:-translate-x-1/2"
                style={{
                  borderColor: color,
                  background: `${color}20`,
                  boxShadow: `0 0 20px ${color}30`,
                }}
              >
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
              </div>

              {/* Content */}
              <div
                className={`flex-1 lg:w-[calc(50%-40px)] ${
                  isRight ? 'lg:pr-16' : 'lg:pl-16'
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-white/20">
                  {/* Month badge */}
                  <div className="mb-3 flex items-center gap-3">
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: `${color}20`,
                        color,
                        border: `1px solid ${color}40`,
                      }}
                    >
                      {event.month}
                    </span>
                    <span
                      className="text-[10px] font-medium uppercase tracking-widest"
                      style={{ color: `${color}99` }}
                    >
                      {typeLabelMap[event.type]}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="mb-2 text-lg font-bold text-[#f0f0ff]">
                    {event.title}
                  </h4>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-[#f0f0ff]/60">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Spacer for opposite side on desktop */}
              <div className="hidden lg:block lg:w-[calc(50%-40px)]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
