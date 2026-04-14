import React from 'react';

const items = [
  '127 Projects Delivered',
  'Avg. 10-Week Delivery',
  '40-Point Code Review Standard',
  '94% On-Time Launch',
  'React · Node · Cloud · Mobile',
  'Full-Stack Capability',
  'Remote-First Team',
  'Est. 2018',
];

export default function Ticker() {
  const doubled = [...items, ...items];

  return (
    <div
      className="border-y overflow-hidden py-3"
      style={{ borderColor: 'rgba(20,184,166,0.2)', background: 'rgba(20,184,166,0.04)' }}
    >
      <div className="flex">
        <div className="ticker-track flex items-center gap-0">
          {doubled?.map((item, i) => (
            <React.Fragment key={i}>
              <span className="font-mono text-xs text-slate-text/70 tracking-widest uppercase whitespace-nowrap px-2">
                {item}
              </span>
              <span className="text-teal mx-4 text-xs">◆</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}