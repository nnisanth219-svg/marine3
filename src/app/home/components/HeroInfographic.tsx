'use client';
import React, { useEffect, useRef, useState } from 'react';

interface CalloutData {
  id: string;
  label: string;
  value: string;
  target: number;
  suffix: string;
  prefix: string;
  x: number;
  y: number;
  lineX2: number;
  lineY2: number;
  cardSide: 'left' | 'right';
  delay: number;
  zone: string;
}

const callouts: CalloutData[] = [
  {
    id: 'projects',
    label: 'Projects Delivered',
    value: '127',
    target: 127,
    suffix: '',
    prefix: '',
    x: 220,
    y: 155,
    lineX2: 100,
    lineY2: 100,
    cardSide: 'left',
    delay: 0.4,
    zone: 'DEPLOYED',
  },
  {
    id: 'delivery',
    label: 'Avg Delivery',
    value: '10',
    target: 10,
    suffix: ' WEEKS',
    prefix: '',
    x: 420,
    y: 90,
    lineX2: 420,
    lineY2: 30,
    cardSide: 'right',
    delay: 0.7,
    zone: 'TIMELINE',
  },
  {
    id: 'code',
    label: 'Review Points',
    value: '40',
    target: 40,
    suffix: '-PT',
    prefix: '',
    x: 580,
    y: 150,
    lineX2: 680,
    lineY2: 95,
    cardSide: 'right',
    delay: 1.0,
    zone: 'QUALITY',
  },
  {
    id: 'launch',
    label: 'On-Time Launch',
    value: '94',
    target: 94,
    suffix: '%',
    prefix: '',
    x: 500,
    y: 220,
    lineX2: 640,
    lineY2: 255,
    cardSide: 'right',
    delay: 1.3,
    zone: 'SUCCESS',
  },
];

function useCounter(target: number, duration: number, active: boolean): number {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(target * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration, active]);

  return count;
}

function CalloutCard({
  callout,
  active,
}: {
  callout: CalloutData;
  active: boolean;
}) {
  const count = useCounter(callout.target, 1800, active);

  return (
    <g>
      {/* Animated line */}
      <line
        x1={callout.x}
        y1={callout.y}
        x2={callout.lineX2}
        y2={callout.lineY2}
        stroke="#14B8A6"
        strokeWidth="1"
        strokeDasharray="80"
        strokeDashoffset={active ? 0 : 80}
        style={{
          transition: `stroke-dashoffset 0.7s cubic-bezier(0.16,1,0.3,1) ${callout.delay}s`,
        }}
        opacity={active ? 1 : 0}
      />

      {/* Dot at code point */}
      <circle
        cx={callout.x}
        cy={callout.y}
        r="3"
        fill="#14B8A6"
        opacity={active ? 1 : 0}
        style={{ transition: `opacity 0.3s ease ${callout.delay}s` }}
      />
      <circle
        cx={callout.x}
        cy={callout.y}
        r="6"
        fill="none"
        stroke="#14B8A6"
        strokeWidth="0.5"
        opacity={active ? 0.4 : 0}
        style={{ transition: `opacity 0.3s ease ${callout.delay}s` }}
      />

      {/* Card */}
      {callout.cardSide === 'left' ? (
        <foreignObject
          x={callout.lineX2 - 110}
          y={callout.lineY2 - 32}
          width="108"
          height="64"
          opacity={active ? 1 : 0}
          style={{
            transition: `opacity 0.4s ease ${callout.delay + 0.15}s`,
          }}
        >
          <div
            style={{
              background: 'rgba(45,45,58,0.95)',
              border: '1px solid rgba(232,97,26,0.35)',
              borderLeft: '2px solid #E8611A',
              padding: '8px 10px',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            <div
              style={{
                fontSize: '8px',
                color: '#A0A0B0',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '2px',
              }}
            >
              {callout.zone}
            </div>
            <div
              style={{
                fontSize: '20px',
                fontWeight: '700',
                color: '#F0F0F8',
                lineHeight: 1,
              }}
            >
              {count}
              {callout.suffix}
            </div>
            <div
              style={{
                fontSize: '8px',
                color: '#A0A0B0',
                letterSpacing: '0.06em',
                marginTop: '2px',
              }}
            >
              {callout.label}
            </div>
          </div>
        </foreignObject>
      ) : (
        <foreignObject
          x={callout.lineX2 + 2}
          y={callout.lineY2 - 32}
          width="108"
          height="64"
          opacity={active ? 1 : 0}
          style={{
            transition: `opacity 0.4s ease ${callout.delay + 0.15}s`,
          }}
        >
          <div
            style={{
              background: 'rgba(45,45,58,0.95)',
              border: '1px solid rgba(232,97,26,0.35)',
              borderLeft: '2px solid #E8611A',
              padding: '8px 10px',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            <div
              style={{
                fontSize: '8px',
                color: '#A0A0B0',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '2px',
              }}
            >
              {callout.zone}
            </div>
            <div
              style={{
                fontSize: '20px',
                fontWeight: '700',
                color: '#F0F0F8',
                lineHeight: 1,
              }}
            >
              {count}
              {callout.suffix}
            </div>
            <div
              style={{
                fontSize: '8px',
                color: '#A0A0B0',
                letterSpacing: '0.06em',
                marginTop: '2px',
              }}
            >
              {callout.label}
            </div>
          </div>
        </foreignObject>
      )}
    </g>
  );
}

export default function HeroInfographic() {
  const [active, setActive] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setActive(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
        {/* Background atmospheric glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 60%, rgba(20,184,166,0.06) 0%, transparent 70%)',
        }}
      />

      <svg
        ref={svgRef}
        viewBox="0 0 800 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full"
        aria-label="CodeCraft software development workflow diagram"
      >
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(148,163,184,0.05)"
              strokeWidth="0.5"
            />
          </pattern>
          <linearGradient id="hullGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#334155" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#334155" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="800" height="320" fill="url(#grid)" />

        {/* Water line */}
        <line
          x1="60"
          y1="235"
          x2="740"
          y2="235"
          stroke="rgba(26,90,140,0.4)"
          strokeWidth="1"
          strokeDasharray="6 4"
        />
        <text
          x="66"
          y="230"
          fontSize="7"
          fill="rgba(160,160,176,0.5)"
          fontFamily="JetBrains Mono"
          letterSpacing="0.1em"
        >
          WATERLINE
        </text>

        {/* Hull shadow/water reflection */}
        <ellipse
          cx="400"
          cy="250"
          rx="280"
          ry="15"
          fill="url(#waterGrad)"
          opacity="0.6"
        />

        {/* === BOAT HULL CROSS-SECTION === */}

        {/* Server architecture illustration */}
        <g opacity={active ? 1 : 0} style={{ transition: 'opacity 0.6s ease 0.2s' }}>
          {/* Base platform */}
          <rect x="150" y="220" width="500" height="40" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="1" />
          
          {/* Server nodes */}
          <rect x="180" y="170" width="80" height="80" rx="4" fill="#0F172A" stroke="#14B8A6" strokeWidth="1" opacity={active ? 0.8 : 0} style={{ transition: 'opacity 0.4s ease 0.3s' }} />
          <rect x="280" y="170" width="80" height="80" rx="4" fill="#0F172A" stroke="#14B8A6" strokeWidth="1" opacity={active ? 0.8 : 0} style={{ transition: 'opacity 0.4s ease 0.35s' }} />
          <rect x="380" y="150" width="100" height="100" rx="4" fill="#0F172A" stroke="#14B8A6" strokeWidth="1.5" opacity={active ? 0.9 : 0} style={{ transition: 'opacity 0.4s ease 0.4s' }} />
          <rect x="500" y="170" width="80" height="80" rx="4" fill="#0F172A" stroke="#14B8A6" strokeWidth="1" opacity={active ? 0.8 : 0} style={{ transition: 'opacity 0.4s ease 0.45s' }} />
          <rect x="600" y="170" width="80" height="80" rx="4" fill="#0F172A" stroke="#14B8A6" strokeWidth="1" opacity={active ? 0.8 : 0} style={{ transition: 'opacity 0.4s ease 0.5s' }} />
        </g>

        {/* Connection lines between nodes */}
        <g opacity={active ? 0.6 : 0} style={{ transition: 'opacity 0.5s ease 0.6s' }}>
          <line x1="260" y1="210" x2="280" y2="210" stroke="#14B8A6" strokeWidth="1" strokeDasharray="4 2" />
          <line x1="360" y1="210" x2="380" y2="210" stroke="#14B8A6" strokeWidth="1" strokeDasharray="4 2" />
          <line x1="480" y1="210" x2="500" y2="210" stroke="#14B8A6" strokeWidth="1" strokeDasharray="4 2" />
          <line x1="580" y1="210" x2="600" y2="210" stroke="#14B8A6" strokeWidth="1" strokeDasharray="4 2" />
        </g>

        {/* Data flow indicators */}
        <g opacity={active ? 0.5 : 0} style={{ transition: 'opacity 0.5s ease 0.7s' }}>
          <circle cx="430" cy="120" r="3" fill="#14B8A6" />
          <circle cx="450" cy="135" r="2" fill="#14B8A6" />
          <circle cx="410" cy="135" r="2" fill="#14B8A6" />
          <line x1="430" y1="150" x2="430" y2="120" stroke="#14B8A6" strokeWidth="0.5" strokeDasharray="2 2" />
        </g>

        {/* Callout data overlays */}
        {callouts.map((c) => (
          <CalloutCard key={c.id} callout={c} active={active} />
        ))}

        {/* Scan line effect */}
        <rect
          x="60"
          y="0"
          width="680"
          height="2"
          fill="rgba(20,184,166,0.3)"
          opacity={active ? 1 : 0}
          style={{
            transition: 'opacity 0.3s ease 0.5s',
            animation: active ? 'scanLine 4s ease-in-out 1s infinite' : 'none',
          }}
        />
      </svg>

      {/* Status label */}
      <div className="absolute top-2 left-2 flex items-center gap-2 opacity-60">
        <div className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse" />
        <span className="font-mono text-xs text-slate-text tracking-widest uppercase">
          Systems Online
        </span>
      </div>

      {/* Version tag */}
      <div className="absolute top-2 right-2 opacity-40">
        <span className="font-mono text-xs text-slate-text tracking-wider">
          v3.2.0 / CODECRAFT
        </span>
      </div>
    </div>
  );
}