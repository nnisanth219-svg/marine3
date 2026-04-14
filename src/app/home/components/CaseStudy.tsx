'use client';
import React, { useRef, useEffect, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export interface TimelineStep {
  day: string;
  title: string;
  detail: string;
}

export interface ProjectStudyData {
  id: string;
  caseNumber: string;
  client: string;
  projectType: string;
  year: number;
  // Problem
  problemTitle: string;
  problemSummary: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  scope: string;
  beforeImage: string;
  beforeImageAlt: string;
  diagnosticItems: { label: string; value: string }[];
  // Process
  timeline: TimelineStep[];
  // Result
  afterImage: string;
  afterImageAlt: string;
  resultMetrics: { label: string; value: string; unit?: string }[];
  finalCost: string;
  turnaround: string;
}

interface ProjectStudyProps {
  data: ProjectStudyData;
  index: number;
}

export default function ProjectStudy({ data, index }: ProjectStudyProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const severityClass =
    data.severity === 'HIGH' ? 'status-critical'
      : data.severity === 'MEDIUM' ? 'status-warning' : 'status-success';

  return (
    <section
      id={`case-${data.id}`}
      ref={ref}
      className="py-20 px-6 border-t border-white/5 relative"
      style={{ background: index % 2 === 0 ? 'var(--midnight)' : 'rgba(30,41,59,0.3)' }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Case header */}
        <div
          className={`mb-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex items-center gap-4 mb-4 flex-wrap">
            <span className="label-tag">Case Study {data.caseNumber}</span>
            <span className="font-mono text-xs text-slate-text/50 tracking-wider">
              {data.projectType} · {data.year}
            </span>
          </div>
          <h2 className="font-display font-medium text-off-white text-4xl md:text-5xl leading-tight mb-2">
            {data.client}
          </h2>
          <p className="font-body text-slate-text text-lg max-w-2xl">
            {data.problemTitle}
          </p>
        </div>

        {/* ── ACT 1: THE PROBLEM ── */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-px h-5 bg-teal" />
            <span className="font-mono text-xs text-teal tracking-widest uppercase">
              01 / The Problem
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Before image */}
            <div
              className={`case-image overflow-hidden transition-all duration-700 delay-100 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="relative aspect-[4/3]">
                <AppImage
                  src={data.beforeImage}
                  alt={data.beforeImageAlt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="font-mono text-xs text-slate-text/70 tracking-wider uppercase">
                    Before — Problem Assessment
                  </span>
                </div>
              </div>
            </div>

            {/* Diagnostic card */}
            <div
              className={`transition-all duration-700 delay-200 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="metric-card p-6 mb-4">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs text-slate-text/60 tracking-widest uppercase">
                    Diagnostic Summary
                  </span>
                  <span
                    className={`font-mono text-xs tracking-wider px-2 py-0.5 ${severityClass}`}
                  >
                    {data.severity} PRIORITY
                  </span>
                </div>

                <div className="space-y-3 mb-5">
                  {data.diagnosticItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between items-start gap-4 border-b border-white/5 pb-3 last:border-0 last:pb-0"
                    >
                      <span className="font-body text-xs text-slate-text/60 uppercase tracking-wider flex-shrink-0">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-slate-light text-right">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-midnight/40 p-4 border border-white/5 rounded-md">
                  <span className="font-body text-xs text-slate-text/50 tracking-wider block mb-1 uppercase">
                    Scope
                  </span>
                  <p className="font-body text-sm text-slate-light leading-relaxed">
                    {data.scope}
                  </p>
                </div>
              </div>

              <p className="font-body text-slate-text leading-relaxed text-sm">
                {data.problemSummary}
              </p>
            </div>
          </div>
        </div>

        {/* ── ACT 2: THE PROCESS ── */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-px h-5 bg-teal" />
            <span className="font-mono text-xs text-teal tracking-widest uppercase">
              02 / The Process
            </span>
          </div>

          <div className="overflow-x-auto pb-4">
            <div className="flex gap-0 min-w-max md:min-w-0 md:grid md:grid-cols-4 lg:grid-cols-5">
              {data.timeline.map((step, i) => (
                <div
                  key={i}
                  className={`relative flex-shrink-0 w-44 md:w-auto transition-all duration-500 ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
                >
                  {/* Connector line */}
                  {i < data.timeline.length - 1 && (
                    <div
                      className="hidden md:block absolute top-3 left-[calc(50%+14px)] right-0 h-px"
                      style={{ background: 'rgba(148,163,184,0.12)' }}
                    />
                  )}

                  <div className="flex flex-col items-start md:items-center px-3 py-4">
                    {/* Step dot */}
                    <div className="relative mb-3">
                      <div
                        className="w-6 h-6 rounded-full border border-teal/40 flex items-center justify-center"
                        style={{ background: 'rgba(20,184,166,0.1)' }}
                      >
                        <div className="w-2 h-2 bg-teal rounded-full" />
                      </div>
                    </div>

                    <span className="font-mono text-xs text-teal/70 tracking-wider mb-1">
                      {step.day}
                    </span>
                    <span className="font-display font-medium text-xs text-off-white mb-1 md:text-center">
                      {step.title}
                    </span>
                    <span className="font-body text-xs text-slate-text/60 md:text-center leading-snug">
                      {step.detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── ACT 3: THE RESULT ── */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-px h-5 bg-teal" />
            <span className="font-mono text-xs text-teal tracking-widest uppercase">
              03 / The Result
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* After image */}
            <div
              className={`case-image overflow-hidden transition-all duration-700 delay-100 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="relative aspect-[4/3]">
                <AppImage
                  src={data.afterImage}
                  alt={data.afterImageAlt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                  <span className="font-mono text-xs text-emerald-400/80 tracking-wider">
                    PRODUCTION READY
                  </span>
                </div>
              </div>
            </div>

            {/* Metric cards */}
            <div
              className={`transition-all duration-700 delay-200 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="metric-card p-5 col-span-2 sm:col-span-1">
                  <div className="font-body text-xs text-slate-text/50 tracking-wider uppercase mb-2">
                    Timeline
                  </div>
                  <div className="font-display text-3xl font-medium text-off-white">
                    {data.turnaround}
                  </div>
                  <div className="font-mono text-xs text-teal mt-1">WEEKS DELIVERY</div>
                </div>
                <div className="metric-card p-5 col-span-2 sm:col-span-1">
                  <div className="font-body text-xs text-slate-text/50 tracking-wider uppercase mb-2">
                    Investment
                  </div>
                  <div className="font-display text-3xl font-medium text-off-white">
                    {data.finalCost}
                  </div>
                  <div className="font-mono text-xs text-teal mt-1">FIXED SCOPE</div>
                </div>

                {data.resultMetrics.map((m) => (
                  <div key={m.label} className="data-card p-4">
                    <div className="font-body text-xs text-slate-text/50 tracking-wider uppercase mb-1">
                      {m.label}
                    </div>
                    <div className="font-display text-2xl font-medium text-off-white">
                      {m.value}
                    </div>
                    {m.unit && (
                      <div className="font-mono text-xs text-slate-text/40 mt-0.5">{m.unit}</div>
                    )}
                  </div>
                ))}
              </div>

              <div className="metric-card p-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center flex-shrink-0">
                  <Icon name="CheckCircleIcon" variant="solid" size={16} className="text-emerald-400" />
                </div>
                <div>
                  <div className="font-mono text-xs text-emerald-400 tracking-wider mb-0.5">
                    LAUNCH SUCCESSFUL
                  </div>
                  <div className="font-body text-xs text-slate-text/60">
                    All systems deployed · Client trained and onboarded
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}