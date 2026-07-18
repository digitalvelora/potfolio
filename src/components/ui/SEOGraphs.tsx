'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import type { SEODataPoint } from '@/types/portfolio';

interface SEOGraphsProps {
  data: SEODataPoint[];
}

export default function SEOGraphs({ data }: SEOGraphsProps) {
  const lineChartRef = useRef<SVGSVGElement>(null);
  const barChartRef = useRef<SVGSVGElement>(null);
  const [lineAnimated, setLineAnimated] = useState(false);
  const [barAnimated, setBarAnimated] = useState(false);

  const CHART_W = 440;
  const CHART_H = 220;
  const PAD_L = 55;
  const PAD_R = 20;
  const PAD_T = 20;
  const PAD_B = 40;
  const PLOT_W = CHART_W - PAD_L - PAD_R;
  const PLOT_H = CHART_H - PAD_T - PAD_B;

  // Organic traffic data
  const maxTraffic = Math.max(...data.map((d) => d.organicTraffic));
  const trafficCeil = Math.ceil(maxTraffic / 10000) * 10000;

  // Keywords data
  const maxKeywords = Math.max(...data.map((d) => d.keywords));
  const keywordsCeil = Math.ceil(maxKeywords / 500) * 500;

  const getTrafficPoint = useCallback(
    (index: number, value: number) => {
      const x = PAD_L + (index / (data.length - 1)) * PLOT_W;
      const y = PAD_T + PLOT_H - (value / trafficCeil) * PLOT_H;
      return { x, y };
    },
    [data.length, trafficCeil, PLOT_W, PLOT_H]
  );

  const linePath = data
    .map((d, i) => {
      const { x, y } = getTrafficPoint(i, d.organicTraffic);
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ');

  const areaPath = (() => {
    const start = `M${PAD_L + 0},${PAD_T + PLOT_H}`;
    const lines = data
      .map((d, i) => {
        const { x, y } = getTrafficPoint(i, d.organicTraffic);
        return `L${x},${y}`;
      })
      .join(' ');
    const end = `L${PAD_L + PLOT_W},${PAD_T + PLOT_H}Z`;
    return `${start} ${lines} ${end}`;
  })();

  // IntersectionObserver for line chart
  useEffect(() => {
    const el = lineChartRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLineAnimated(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // IntersectionObserver for bar chart
  useEffect(() => {
    const el = barChartRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBarAnimated(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const gridLineCount = 5;
  const formatTraffic = (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(0)}K` : String(v));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Line Chart — Organic Traffic */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#00f5ff]">
          Organic Traffic Growth
        </h4>
        <svg
          ref={lineChartRef}
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          className="w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="trafficGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00f5ff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00f5ff" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {Array.from({ length: gridLineCount + 1 }).map((_, i) => {
            const y = PAD_T + (i / gridLineCount) * PLOT_H;
            const val = trafficCeil - (i / gridLineCount) * trafficCeil;
            return (
              <g key={`grid-${i}`}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={PAD_L + PLOT_W}
                  y2={y}
                  stroke="rgba(240,240,255,0.06)"
                  strokeWidth="1"
                />
                <text
                  x={PAD_L - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="rgba(240,240,255,0.35)"
                  fontSize="9"
                  fontFamily="system-ui"
                >
                  {formatTraffic(val)}
                </text>
              </g>
            );
          })}

          {/* X-axis labels */}
          {data.map((d, i) => {
            const x = PAD_L + (i / (data.length - 1)) * PLOT_W;
            return (
              <text
                key={`xlabel-${i}`}
                x={x}
                y={CHART_H - 8}
                textAnchor="middle"
                fill="rgba(240,240,255,0.35)"
                fontSize="10"
                fontFamily="system-ui"
              >
                {d.month}
              </text>
            );
          })}

          {/* Area fill */}
          <path
            d={areaPath}
            fill="url(#trafficGrad)"
            className="transition-opacity duration-1000"
            style={{ opacity: lineAnimated ? 1 : 0 }}
          />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 1200,
              strokeDashoffset: lineAnimated ? 0 : 1200,
              transition: 'stroke-dashoffset 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
          />

          {/* Dots */}
          {data.map((d, i) => {
            const { x, y } = getTrafficPoint(i, d.organicTraffic);
            return (
              <circle
                key={`dot-${i}`}
                cx={x}
                cy={y}
                r="4"
                fill="#0a0a0f"
                stroke="#00f5ff"
                strokeWidth="2"
                className="transition-opacity duration-500"
                style={{
                  opacity: lineAnimated ? 1 : 0,
                  transitionDelay: `${0.3 + i * 0.15}s`,
                }}
              />
            );
          })}
        </svg>
      </div>

      {/* Bar Chart — Keywords Ranked */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#8b5cf6]">
          Keywords Ranked
        </h4>
        <svg
          ref={barChartRef}
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          className="w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="barGrad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {Array.from({ length: gridLineCount + 1 }).map((_, i) => {
            const y = PAD_T + (i / gridLineCount) * PLOT_H;
            const val = keywordsCeil - (i / gridLineCount) * keywordsCeil;
            return (
              <g key={`bgrid-${i}`}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={PAD_L + PLOT_W}
                  y2={y}
                  stroke="rgba(240,240,255,0.06)"
                  strokeWidth="1"
                />
                <text
                  x={PAD_L - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="rgba(240,240,255,0.35)"
                  fontSize="9"
                  fontFamily="system-ui"
                >
                  {val >= 1000 ? `${(val / 1000).toFixed(1)}K` : val}
                </text>
              </g>
            );
          })}

          {/* Bars */}
          {data.map((d, i) => {
            const barW = (PLOT_W / data.length) * 0.55;
            const gap = PLOT_W / data.length;
            const x = PAD_L + i * gap + (gap - barW) / 2;
            const barH = (d.keywords / keywordsCeil) * PLOT_H;
            const y = PAD_T + PLOT_H - barH;

            return (
              <g key={`bar-${i}`}>
                <rect
                  x={x}
                  y={barAnimated ? y : PAD_T + PLOT_H}
                  width={barW}
                  height={barAnimated ? barH : 0}
                  rx="4"
                  fill="url(#barGrad)"
                  style={{
                    transition: `y 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.1}s, height 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.1}s`,
                  }}
                />
                {/* Top glow */}
                <rect
                  x={x}
                  y={barAnimated ? y : PAD_T + PLOT_H}
                  width={barW}
                  height="2"
                  rx="1"
                  fill="#8b5cf6"
                  className="transition-all duration-700"
                  style={{
                    opacity: barAnimated ? 1 : 0,
                    transitionDelay: `${0.5 + i * 0.1}s`,
                  }}
                />
                {/* Label */}
                <text
                  x={x + barW / 2}
                  y={CHART_H - 8}
                  textAnchor="middle"
                  fill="rgba(240,240,255,0.35)"
                  fontSize="10"
                  fontFamily="system-ui"
                >
                  {d.month}
                </text>
                {/* Value label */}
                <text
                  x={x + barW / 2}
                  y={barAnimated ? y - 6 : PAD_T + PLOT_H - 6}
                  textAnchor="middle"
                  fill="#8b5cf6"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="system-ui"
                  className="transition-all duration-700"
                  style={{
                    opacity: barAnimated ? 1 : 0,
                    transitionDelay: `${0.6 + i * 0.1}s`,
                  }}
                >
                  {d.keywords >= 1000 ? `${(d.keywords / 1000).toFixed(1)}K` : d.keywords}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
