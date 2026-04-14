'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const projectTypes = [
  'Select project type...',
  'Web Application (SaaS)',
  'Mobile Application (iOS/Android)',
  'E-commerce Platform',
  'Internal Business Tool',
  'API / Backend Development',
  'UI/UX Design & Frontend',
  'Legacy System Modernization',
  'Technical Architecture Review',
  'Other',
];

const issueOptions = [
  { id: 'frontend', label: 'Frontend Development (React, Vue, Next.js)' },
  { id: 'backend', label: 'Backend / API Development' },
  { id: 'mobile', label: 'Mobile App (iOS/Android)' },
  { id: 'database', label: 'Database Design & Optimization' },
  { id: 'cloud', label: 'Cloud Infrastructure (AWS/GCP/Azure)' },
  { id: 'legacy', label: 'Legacy System Migration' },
];

export default function LeadForm() {
  const [issues, setIssues] = useState<string[]>([]);
  const [location, setLocation] = useState('idea');
  const [fileName, setFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleIssue = (id: string) => {
    setIssues((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend connection point — connect to your CRM or email handler here
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden" style={{ background: 'var(--charcoal)' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 80% at 50% 100%, rgba(20,184,166,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <span className="label-tag mb-4 inline-block">Project Inquiry</span>
          <h2 className="font-display font-medium text-off-white text-4xl md:text-5xl leading-tight mb-4">
            Start Your Project
          </h2>
          <p className="font-body text-slate-text leading-relaxed">
            Tell us about your software project. We will review the details and
            respond with a detailed proposal within two business days. No pressure,
            no obligation — just an honest assessment from engineers who have
            shipped dozens of products.
          </p>
        </div>

        {submitted ? (
          <div className="max-w-xl mx-auto text-center py-20">
            <div className="w-16 h-16 bg-teal/10 border border-teal/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="CheckCircleIcon" variant="outline" size={32} className="text-teal" />
            </div>
            <h3 className="font-display text-2xl text-off-white mb-3">
              Request Received
            </h3>
            <p className="font-body text-slate-text">
              We will review your project and reach out within two business days. Watch your inbox — we will contact you from{' '}
              <span className="text-teal">hello@codecraft.studio</span>
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* ── PRIMARY FORM ── */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-3 space-y-8"
            >
              {/* Project budget + type */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Estimated Budget</label>
                  <select className="form-field" required defaultValue="">
                    <option value="">Select range...</option>
                    <option value="25-50k">$25,000 – $50,000</option>
                    <option value="50-100k">$50,000 – $100,000</option>
                    <option value="100-250k">$100,000 – $250,000</option>
                    <option value="250k+">$250,000+</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Project Type</label>
                  <select className="form-field" required defaultValue="">
                    {projectTypes.map((t) => (
                      <option key={t} value={t === projectTypes[0] ? '' : t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Primary needs checkboxes */}
              <div>
                <label className="form-label mb-3">Primary Needs</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {issueOptions.map((opt) => (
                    <label key={opt.id} className="checkbox-item">
                      <input
                        type="checkbox"
                        checked={issues.includes(opt.id)}
                        onChange={() => toggleIssue(opt.id)}
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </div>

              {/* Current stage */}
              <div>
                <label className="form-label mb-3">Current Stage</label>
                <div className="flex gap-6 flex-wrap">
                  <label className="radio-item">
                    <input
                      type="radio"
                      name="stage"
                      value="idea"
                      checked={location === 'idea'}
                      onChange={() => setLocation('idea')}
                    />
                    Idea / Concept
                  </label>
                  <label className="radio-item">
                    <input
                      type="radio"
                      name="stage"
                      value="design"
                      checked={location === 'design'}
                      onChange={() => setLocation('design')}
                    />
                    Design / Prototype
                  </label>
                  <label className="radio-item">
                    <input
                      type="radio"
                      name="stage"
                      value="development"
                      checked={location === 'development'}
                      onChange={() => setLocation('development')}
                    />
                    In Development
                  </label>
                  <label className="radio-item">
                    <input
                      type="radio"
                      name="stage"
                      value="maintenance"
                      checked={location === 'maintenance'}
                      onChange={() => setLocation('maintenance')}
                    />
                    Needs Maintenance
                  </label>
                </div>
              </div>

              {/* Contact info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Your Name</label>
                  <input type="text" placeholder="Alex Chen" className="form-field" required />
                </div>
                <div>
                  <label className="form-label">Company</label>
                  <input type="text" placeholder="Acme Inc." className="form-field" />
                </div>
              </div>
              <div>
                <label className="form-label">Email</label>
                <input type="email" placeholder="alex@example.com" className="form-field" required />
              </div>

              {/* Document upload */}
              <div>
                <label className="form-label mb-3">Upload Requirements (optional)</label>
                <label className="upload-zone flex flex-col items-center justify-center py-10 px-6 text-center cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.md"
                    multiple
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <Icon name="DocumentTextIcon" variant="outline" size={28} className="text-slate-text/40 mb-3" />
                  <span className="font-mono text-xs text-slate-text/50 tracking-wider mb-1">
                    {fileName || 'DRAG & DROP OR CLICK TO UPLOAD'}
                  </span>
                  <span className="font-body text-xs text-slate-text/30">
                    PDF, DOC, MD · Max 10MB per file
                  </span>
                </label>
              </div>

              <button type="submit" className="btn-primary w-full py-4 text-sm flex items-center justify-center gap-3">
                <span>Submit Project Request</span>
                <Icon name="ArrowRightIcon" variant="outline" size={16} className="text-off-white" />
              </button>
            </form>

            {/* ── SECONDARY PATH ── */}
            <div className="lg:col-span-2">
              {/* Quick consultation CTA */}
              <div
                className="card-surface p-8 mb-6"
                style={{ borderLeft: '3px solid var(--teal)' }}
              >
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-10 h-10 bg-teal/10 border border-teal/20 flex items-center justify-center flex-shrink-0 rounded-md">
                    <Icon name="CalendarDaysIcon" variant="outline" size={18} className="text-teal" />
                  </div>
                  <div>
                    <h3 className="font-display font-medium text-off-white tracking-wide mb-1">
                      Book a Consultation
                    </h3>
                    <p className="font-body text-sm text-slate-text/60 leading-relaxed">
                      Already have a clear vision? Skip the form and book a
                      30-minute discovery call directly with our team.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div>
                    <label className="form-label">Preferred Date</label>
                    <input type="date" className="form-field" />
                  </div>
                  <div>
                    <label className="form-label">Phone (optional)</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      className="form-field"
                    />
                  </div>
                </div>

                <button className="btn-secondary w-full py-3 text-xs flex items-center justify-center gap-2">
                  <Icon name="VideoCameraIcon" variant="outline" size={14} className="text-slate-text" />
                  Schedule Discovery Call
                </button>
              </div>

              {/* Contact info */}
              <div className="card-surface p-6 space-y-4">
                <div className="font-mono text-xs text-slate-text/50 tracking-widest uppercase mb-4">
                  Contact the Studio
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="EnvelopeIcon" variant="outline" size={15} className="text-teal flex-shrink-0" />
                  <span className="font-mono text-sm text-slate-light">hello@codecraft.studio</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="ChatBubbleLeftRightIcon" variant="outline" size={15} className="text-teal flex-shrink-0" />
                  <span className="font-mono text-sm text-slate-light">Slack Connect available</span>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="MapPinIcon" variant="outline" size={15} className="text-teal flex-shrink-0 mt-0.5" />
                  <span className="font-body text-xs text-slate-text/70 leading-relaxed">
                    Remote-first team<br />
                    HQ in San Francisco, CA
                  </span>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <div className="font-mono text-xs text-slate-text/40 tracking-wider">
                    Response within 24 hours
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}