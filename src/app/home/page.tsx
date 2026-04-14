'use client';
import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroInfographic from './components/HeroInfographic';
import ProjectStudy, { ProjectStudyData } from './components/CaseStudy';
import StatInterstitial from './components/StatInterstitial';
import LeadForm from './components/LeadForm';
import StickyCTA from './components/StickyCTA';
import Ticker from './components/Ticker';
import Icon from '@/components/ui/AppIcon';

// ── PROJECT CASE STUDY DATA ─────────────────────────────────────
const projectStudies: ProjectStudyData[] = [
{
  id: 'platform',
  caseNumber: '01 / 03',
  client: 'Lumina Analytics',
  projectType: 'SaaS Platform',
  year: 2024,
  problemTitle: 'Legacy dashboard causing 40% user churn — complete platform rebuild required',
  problemSummary:
  'A data analytics startup was losing enterprise clients due to a slow, confusing interface built on outdated tech. User sessions averaged under 3 minutes. The monolithic backend couldn\'t scale beyond 1,000 concurrent users.',
  severity: 'HIGH',
  scope:
  'Full-stack rebuild with React/Next.js frontend, microservices architecture, real-time data pipeline, and enterprise SSO integration.',
  beforeImage:
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  beforeImageAlt:
  'Cluttered legacy analytics dashboard with outdated UI components and poor data visualization',
  diagnosticItems: [
  { label: 'Page Load Time', value: '8.4s — critical threshold' },
  { label: 'User Churn Rate', value: '40% monthly' },
  { label: 'Concurrent Users', value: 'Max 1,000 — hard limit' },
  { label: 'Recommended Action', value: 'Complete rebuild + cloud migration' }],

  timeline: [
  { day: 'Week 1', title: 'Discovery', detail: 'User research, tech audit, architecture planning' },
  { day: 'Week 2–4', title: 'Design System', detail: 'Component library, UI/UX, prototypes' },
  { day: 'Week 5–8', title: 'Development', detail: 'Frontend, APIs, microservices, testing' },
  { day: 'Week 9–10', title: 'Integration', detail: 'Data pipelines, SSO, third-party APIs' },
  { day: 'Week 11', title: 'Launch', detail: 'Deployment, monitoring, client onboarding' }],

  afterImage:
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  afterImageAlt:
  'Modern analytics dashboard with clean data visualizations and real-time metrics display',
  resultMetrics: [
  { label: 'Page Load Time', value: '1.2s', unit: '75% faster' },
  { label: 'User Retention', value: '92%', unit: 'Monthly' }],

  finalCost: '$48,000',
  turnaround: '11'
},
{
  id: 'mobile',
  caseNumber: '02 / 03',
  client: 'Stride Fitness',
  projectType: 'Mobile Application',
  year: 2024,
  problemTitle: 'Cross-platform fitness app with poor performance and crash rates above 15%',
  problemSummary:
  'A fitness startup\'s React Native app was struggling with inconsistent behavior across iOS and Android. Workout tracking was unreliable, push notifications failed 30% of the time, and the app crashed during offline usage.',
  severity: 'HIGH',
  scope:
  'Native module optimization, offline-first architecture, reliable background sync, and complete UI polish.',
  beforeImage:
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
  beforeImageAlt:
  'Mobile phone showing a cluttered fitness app interface with multiple UI issues',
  diagnosticItems: [
  { label: 'Crash Rate', value: '15.3% — critical' },
  { label: 'Push Delivery', value: '70% success rate' },
  { label: 'Offline Reliability', value: 'Data loss on sync' },
  { label: 'App Store Rating', value: '2.8 stars' }],

  timeline: [
  { day: 'Week 1', title: 'Audit', detail: 'Performance profiling, crash analysis' },
  { day: 'Week 2–3', title: 'Architecture', detail: 'Offline-first data layer, sync engine' },
  { day: 'Week 4–6', title: 'Rebuild', detail: 'Native modules, UI polish, testing' },
  { day: 'Week 7', title: 'Beta', detail: 'TestFlight, user testing, bug fixes' },
  { day: 'Week 8', title: 'Release', detail: 'App store submission, launch monitoring' }],

  afterImage:
  "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80",
  afterImageAlt:
  'Modern fitness tracking app on smartphone showing clean workout interface and progress metrics',
  resultMetrics: [
  { label: 'Crash Rate', value: '0.4%', unit: 'Production' },
  { label: 'App Rating', value: '4.7', unit: 'Stars' }],

  finalCost: '$32,000',
  turnaround: '8'
},
{
  id: 'enterprise',
  caseNumber: '03 / 03',
  client: 'Meridian Logistics',
  projectType: 'Enterprise System',
  year: 2023,
  problemTitle: 'Supply chain management system unable to handle 10x growth in order volume',
  problemSummary:
  'A logistics company\'s custom ERP was buckling under load. Database queries timing out, inventory sync taking hours, and the monolithic codebase made adding features nearly impossible. The system threatened to block their expansion.',
  severity: 'HIGH',
  scope:
  'Database optimization, distributed caching layer, API redesign, and incremental microservices extraction.',
  beforeImage:
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  beforeImageAlt:
  'Legacy logistics software interface showing complex tables and outdated enterprise UI patterns',
  diagnosticItems: [
  { label: 'Query Timeout', value: '35% of requests' },
  { label: 'Inventory Sync', value: '4+ hour delay' },
  { label: 'Deployment Time', value: '6 hours — risky' },
  { label: 'Code Coverage', value: '12% — inadequate' }],

  timeline: [
  { day: 'Week 1–2', title: 'Assessment', detail: 'Database profiling, code audit, roadmap' },
  { day: 'Week 3–4', title: 'Foundation', detail: 'Caching layer, monitoring, CI/CD' },
  { day: 'Week 5–8', title: 'Optimization', detail: 'Query tuning, indexing, API redesign' },
  { day: 'Week 9–12', title: 'Extraction', detail: 'Microservices, testing, gradual rollout' },
  { day: 'Week 13–14', title: 'Handoff', detail: 'Documentation, training, support' }],

  afterImage:
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
  afterImageAlt:
  'Modern logistics dashboard with real-time shipment tracking and supply chain visualization',
  resultMetrics: [
  { label: 'Query Time', value: '<200ms', unit: 'P99 latency' },
  { label: 'Deployment', value: '15min', unit: 'Automated' }],

  finalCost: '$85,000',
  turnaround: '14'
}];


// ── SERVICES ──────────────────────────────────────────────────────
const services = [
{ icon: 'CodeBracketIcon', title: 'Web Applications', desc: 'Full-stack development with React, Next.js, and Node.js. From MVPs to enterprise platforms.' },
{ icon: 'DevicePhoneMobileIcon', title: 'Mobile Apps', desc: 'Native iOS/Android and cross-platform solutions using React Native and Flutter.' },
{ icon: 'CloudIcon', title: 'Cloud Architecture', desc: 'AWS, GCP, and Azure infrastructure design. Microservices, serverless, and scalable systems.' },
{ icon: 'CircleStackIcon', title: 'Database Design', desc: 'PostgreSQL, MongoDB, and Redis implementations. Query optimization and data modeling.' },
{ icon: 'PaintBrushIcon', title: 'UI/UX Design', desc: 'User research, design systems, and accessible interfaces that convert visitors to customers.' },
{ icon: 'ShieldCheckIcon', title: 'Technical Strategy', desc: 'Code audits, architecture reviews, and technology roadmaps for growing companies.' }];


export default function HomePage() {
  // Scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-midnight min-h-screen">
      <Header />
      <StickyCTA />

      {/* ══════════════════════════════════════════════════════════
           HERO — Infographic
        ══════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex flex-col justify-center pt-24 pb-0 overflow-hidden grid-bg"
        style={{ backgroundSize: '48px 48px' }}>
        
        {/* Atmospheric layers */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
            'radial-gradient(ellipse 100% 60% at 50% 0%, rgba(20,184,166,0.05) 0%, transparent 60%)'
          }} />
        
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(20,184,166,0.06) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }} />
        

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          {/* Pre-headline tag */}
          <div className="animate-on-scroll mb-6">
            <div className="flex items-center gap-3">
              <span className="label-tag">Premium Software Studio</span>
              <span className="font-mono text-xs text-slate-text/40 tracking-wider">
                Remote-First · Est. 2018
              </span>
            </div>
          </div>

          {/* Headline */}
          <div className="animate-on-scroll delay-1 mb-4">
            <h1
              className="font-display font-medium text-off-white leading-none"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
              
              Complex products.
              <br />
              <em className="not-italic text-teal">
                Clean delivery.
              </em>
            </h1>
          </div>

          {/* Sub */}
          <div className="animate-on-scroll delay-2 mb-10">
            <p className="font-body text-slate-text text-lg md:text-xl max-w-xl leading-relaxed">
              Legacy systems refactored. New platforms architected. Technical
              debt eliminated. We build software that scales with your business.
            </p>
          </div>

          {/* CTAs */}
          <div className="animate-on-scroll delay-3 flex flex-wrap gap-4 mb-16">
            <a href="#contact" className="btn-primary py-4 px-8 text-sm flex items-center gap-3">
              <span>Start Your Project</span>
              <Icon name="ArrowRightIcon" variant="outline" size={16} className="text-off-white" />
            </a>
            <a href="#projects" className="btn-secondary py-4 px-8 text-sm flex items-center gap-3">
              <span>View Case Studies</span>
              <Icon name="ChevronDownIcon" variant="outline" size={16} className="text-slate-text" />
            </a>
          </div>

          {/* SVG Infographic */}
          <div className="animate-on-scroll delay-4" id="sticky-cta-trigger">
            <HeroInfographic />
          </div>
        </div>
      </section>

      {/* Ticker */}
      <Ticker />

      {/* ══════════════════════════════════════════════════════════
           SERVICES — Bento grid
        ══════════════════════════════════════════════════════════ */}
      <section
        id="services"
        className="py-24 px-6 border-t border-white/5"
        style={{ background: 'var(--navy)' }}>
        
        <div className="max-w-6xl mx-auto">
          <div className="animate-on-scroll mb-12">
            <span className="label-tag mb-4 inline-block">Our Services</span>
            <h2 className="font-display font-medium text-off-white text-4xl md:text-5xl leading-tight">
              End-to-end development,
              <br />
              <span className="text-slate-text">not piecemeal solutions.</span>
            </h2>
          </div>

          {/* Bento grid — varied sizes */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {services.map((s, i) =>
            <div
              key={s.title}
              className={`animate-on-scroll card-surface p-6 group cursor-default transition-all duration-300 hover:border-teal/20 ${
              i === 0 ? 'md:col-span-2 md:row-span-1' : ''} ${
              i === 5 ? 'col-span-2 md:col-span-1' : ''}`}
              style={{ transitionDelay: `${i * 0.06}s` }}>
              
                <div className="w-10 h-10 bg-teal/10 border border-teal/20 flex items-center justify-center mb-4 group-hover:border-teal/40 transition-colors rounded-md">
                  <Icon name={s.icon as any} variant="outline" size={20} className="text-teal" />
                </div>
                <h3 className="font-display font-medium text-off-white tracking-wide mb-2">
                  {s.title}
                </h3>
                <p className="font-body text-sm text-slate-text/70 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
           PROJECT CASE STUDIES
        ══════════════════════════════════════════════════════════ */}
      <div id="projects">
        {/* Project Study 1 */}
        <ProjectStudy data={projectStudies[0]} index={0} />

        {/* Interstitial 1 */}
        <StatInterstitial
          value="89"
          target={89}
          label="Client Retention"
          subtext="Nine in ten clients return for additional projects. Quality engineering builds lasting partnerships."
          suffix="%" />
        

        {/* Project Study 2 */}
        <ProjectStudy data={projectStudies[1]} index={1} />

        {/* Interstitial 2 */}
        <StatInterstitial
          value="10"
          target={10}
          label="Average Delivery Time"
          subtext="From kickoff to production. Startups hit their launch windows. Enterprises meet their roadmaps."
          suffix=" WEEKS" />
        

        {/* Project Study 3 */}
        <ProjectStudy data={projectStudies[2]} index={2} />

        {/* Interstitial 3 */}
        <StatInterstitial
          value="127"
          target={127}
          label="Projects Delivered"
          subtext="Since 2018. Each one deployed, documented, and driving business value." />
        
      </div>

      {/* ══════════════════════════════════════════════════════════
           ABOUT — The Studio
        ══════════════════════════════════════════════════════════ */}
      <section
        id="about"
        className="py-24 px-6 border-t border-white/5 relative overflow-hidden"
        style={{ background: 'var(--midnight)' }}>
        
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="animate-on-scroll">
                <span className="label-tag mb-6 inline-block">The Studio</span>
                <h2 className="font-display font-medium text-off-white text-4xl md:text-5xl leading-tight mb-6">
                  We build with purpose.
                  <br />
                  <span className="text-slate-text">You ship with confidence.</span>
                </h2>
                <p className="font-body text-slate-text leading-relaxed mb-6">
                  CodeCraft has partnered with startups and Fortune 500s since
                  2018. We are not a body shop — we are a product studio. Clean
                  code is our craft. Systematic thinking is our approach. And the
                  standard is the same whether you are a seed-stage founder with
                  an MVP or an enterprise team modernizing legacy infrastructure.
                </p>
                <p className="font-body text-slate-text/70 leading-relaxed">
                  Every project gets a dedicated team lead, detailed technical
                  documentation, and a 40-point code review checklist before
                  deployment. We own the quality from first commit to production.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {[{
                icon: 'ShieldCheckIcon',
                title: '40-Point Code Review Standard',
                desc: 'Every line is reviewed for performance, security, and maintainability before merge. Nothing ships untested.'
              },
              {
                icon: 'DocumentTextIcon',
                title: 'Detailed Estimates Before We Start',
                desc: 'Fixed-scope proposals with clear milestones. No scope creep, no surprise invoices.'
              },
              {
                icon: 'UserGroupIcon',
                title: 'Dedicated Team Per Project',
                desc: 'One lead engineer owns your codebase from architecture through deployment. Direct communication, no layers.'
              },
              {
                icon: 'ClockIcon',
                title: 'On-Time Delivery Commitment',
                desc: '94% of projects launch on the date we commit. Product teams trust us with their launch windows.'
              }].
              map((item, i) =>
              <div
                key={item.title}
                className={`animate-on-scroll card-surface p-5 flex items-start gap-4 group hover:border-teal/20 transition-colors delay-${i + 1}`}>
                
                  <div className="w-10 h-10 bg-teal/10 border border-teal/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:border-teal/40 transition-colors rounded-md">
                    <Icon name={item.icon as any} variant="outline" size={18} className="text-teal" />
                  </div>
                  <div>
                    <h3 className="font-display font-medium text-off-white tracking-wide mb-1">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-slate-text/60 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
           LEAD FORM
        ══════════════════════════════════════════════════════════ */}
      <LeadForm />

      <Footer />
    </main>);

}