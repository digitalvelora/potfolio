'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  color?: string;
  decimals?: number;
}

export default function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 2,
  color = '#f0f0ff',
  decimals,
}: AnimatedCounterProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<{ val: number }>({ val: 0 });
  const hasAnimated = useRef(false);
  const [displayValue, setDisplayValue] = useState('0');

  const decimalPlaces =
    decimals ?? (value % 1 !== 0 ? String(value).split('.')[1]?.length ?? 1 : 0);

  const formatValue = useCallback(
    (v: number) => {
      if (decimalPlaces > 0) {
        return v.toLocaleString('en-US', {
          minimumFractionDigits: decimalPlaces,
          maximumFractionDigits: decimalPlaces,
        });
      }
      return Math.round(v).toLocaleString('en-US');
    },
    [decimalPlaces]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          counterRef.current.val = 0;

          gsap.to(counterRef.current, {
            val: value,
            duration,
            ease: 'power2.out',
            onUpdate: () => {
              setDisplayValue(formatValue(counterRef.current.val));
            },
            onComplete: () => {
              setDisplayValue(formatValue(value));
            },
          });
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration, formatValue]);

  return (
    <span
      ref={containerRef}
      className="tabular-nums font-bold"
      style={{ color }}
    >
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
