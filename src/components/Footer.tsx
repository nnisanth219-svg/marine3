import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-midnight py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-teal rounded-full" />
            <span className="font-display font-semibold text-off-white text-sm">
              CodeCraft
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 sm:gap-8">
            <a href="#services" className="nav-link text-xs">Services</a>
            <a href="#projects" className="nav-link text-xs">Projects</a>
            <a href="#contact" className="nav-link text-xs">Contact</a>
            <a href="#" className="nav-link text-xs">Privacy</a>
            <a href="#" className="nav-link text-xs">Terms</a>
          </div>

          {/* Copyright */}
          <p className="font-body text-xs text-slate-text/50 tracking-wider">
            © 2026 CodeCraft Studio
          </p>
        </div>
      </div>
    </footer>
  );
}