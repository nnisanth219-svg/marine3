'use client';
import React, { useEffect, useRef, useState } from 'react';

interface StatInterstitialProps {
  value: string;
  label: string;
  subtext: string;
  prefix?: string;
  suffix?: string;
  target: number;
}

export default function StatInterstitial({
  value,
  label,
  subtext,
  prefix = '',
  suffix = '',
  target,
}: StatInterstitialProps) {
  const [count, setCount] = useState(0);
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered) {
            setTriggered(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [triggered]);

  useEffect(() => {
    if (!triggered) return;
    const duration = 2000;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(
        target % 1 === 0
          ? Math.round(target * eased)
          : parseFloat((target * eased).toFixed(1))
      );
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [triggered, target]);

  return (
    <section className="stat-interstitial py-20 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(20,184,166,0.06) 0%, transparent 70%)',
        }}
      />

      <div ref={ref} className="max-w-3xl mx-auto text-center relative z-10">
        {/* Decorative lines */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <div
            className="h-px flex-1 max-w-24"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(20,184,166,0.4))' }}
          />
          <div className="w-1.5 h-1.5 bg-teal" />
          <div
            className="h-px flex-1 max-w-24"
            style={{ background: 'linear-gradient(90deg, rgba(20,184,166,0.4), transparent)' }}
          />
        </div>

        <div className="font-display font-medium text-off-white" style={{ fontSize: 'clamp(5rem, 15vw, 9rem)', lineHeight: 1 }}>
          {prefix}
          {count}
          {suffix}
        </div>

        <div className="font-mono text-teal text-sm tracking-widest uppercase mt-4 mb-3">
          {label}
        </div>

        <p className="font-body text-slate-text/70 text-base max-w-md mx-auto">
          {subtext}
        </p>
      </div>
    </section>
  );
}