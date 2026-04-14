'use client';
import React, { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const trigger = document.getElementById('sticky-cta-trigger');
    if (!trigger) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && !dismissed) {
            // Show when trigger scrolls out of view
            const rect = trigger.getBoundingClientRect();
            if (rect.top < 0) setVisible(true);
          }
        });
      },
      { threshold: 0 }
    );

    observer?.observe(trigger);

    const handleScroll = () => {
      if (!trigger || dismissed) return;
      const rect = trigger?.getBoundingClientRect();
      setVisible(rect?.top < 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className={`sticky-cta ${visible ? 'visible' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse" />
          <span className="font-mono text-xs text-slate-text tracking-wider hidden sm:block">
            CODECRAFT STUDIO
          </span>
          <span className="font-body text-sm text-slate-light">
            Ready to build something great?
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-primary py-2.5 px-5 text-xs flex items-center gap-2">
            <span>Start Your Project</span>
            <Icon name="ArrowRightIcon" variant="outline" size={14} className="text-off-white" />
          </a>
          <a href="#contact" className="btn-secondary py-2.5 px-4 text-xs hidden sm:flex items-center gap-2">
            <Icon name="CalendarDaysIcon" variant="outline" size={13} className="text-slate-text" />
            Schedule Consultation
          </a>
          <button
            onClick={() => setDismissed(true)}
            className="text-slate-text/40 hover:text-slate-text transition-colors p-1"
            aria-label="Dismiss"
          >
            <Icon name="XMarkIcon" variant="outline" size={16} className="text-current" />
          </button>
        </div>
      </div>
    </div>
  );
}