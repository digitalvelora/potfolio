'use client';

import { motion } from 'framer-motion';
import type { Testimonial } from '@/types/portfolio';

interface ClientFeedbackProps {
  testimonial: Testimonial;
}

export default function ClientFeedback({ testimonial }: ClientFeedbackProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-10"
    >
      {/* Animated gradient border */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-700 group-hover:opacity-100">
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(139,92,246,0.15), transparent 40%, rgba(0,245,255,0.15))',
          }}
        />
      </div>

      {/* Animated glow ring */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: `conic-gradient(from 0deg, transparent, #8b5cf6, transparent, #00f5ff, transparent)`,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px',
        }}
      />

      {/* Quote Icon */}
      <div className="relative mb-6">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          className="text-[#8b5cf6]/40"
        >
          <path
            d="M14 28C14 24.6863 16.6863 22 20 22V22C20 17.5817 16.4183 14 12 14V14C8.68629 14 6 16.6863 6 20V28C6 32.4183 9.58172 36 14 36V36C18.4183 36 22 32.4183 22 28V28C22 28 22 28 22 28H14Z"
            fill="currentColor"
          />
          <path
            d="M36 28C36 24.6863 38.6863 22 42 22V22C42 17.5817 38.4183 14 34 14V14C30.6863 14 28 16.6863 28 20V28C28 32.4183 31.5817 36 36 36V36C40.4183 36 44 32.4183 44 28V28C44 28 44 28 44 28H36Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Quote text */}
      <blockquote className="relative mb-8">
        <p className="text-lg font-medium italic leading-relaxed text-[#f0f0ff]/90 lg:text-xl">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Author & Rating */}
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Avatar placeholder */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#8b5cf6]/30 to-[#00f5ff]/30">
            <span className="text-lg font-bold text-[#f0f0ff]">
              {testimonial.author.charAt(0)}
            </span>
          </div>

          <div>
            <p className="font-semibold text-[#f0f0ff]">{testimonial.author}</p>
            <p className="text-sm text-[#f0f0ff]/50">
              {testimonial.role}, {testimonial.company}
            </p>
          </div>
        </div>

        {/* Star rating */}
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill={i < testimonial.rating ? '#f59e0b' : 'none'}
              stroke={i < testimonial.rating ? '#f59e0b' : 'rgba(240,240,255,0.2)'}
              strokeWidth="1.5"
            >
              <path d="M8 1.5l1.85 3.75L14 5.9l-3 2.92.71 4.13L8 10.94l-3.71 1.96.71-4.13-3-2.92 4.15-.65L8 1.5z" />
            </svg>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
