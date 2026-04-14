/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'midnight': '#0F172A',
        'navy': '#1E293B',
        'navy-light': '#334155',
        'slate-text': '#94A3B8',
        'slate-light': '#CBD5E1',
        'teal': '#14B8A6',
        'teal-dark': '#0D9488',
        'off-white': '#F8FAFC',
        background: '#0F172A',
        foreground: '#F8FAFC',
        primary: {
          DEFAULT: '#14B8A6',
          foreground: '#F8FAFC',
        },
        secondary: {
          DEFAULT: '#1E293B',
          foreground: '#94A3B8',
        },
        border: 'rgba(148, 163, 184, 0.12)',
        muted: {
          DEFAULT: '#1E293B',
          foreground: '#94A3B8',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        body: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(160, 160, 176, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(160, 160, 176, 0.04) 1px, transparent 1px)`,
      },
      backgroundSize: {
        'grid': '48px 48px',
      },
      animation: {
        'anim-in': 'animIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-teal': 'pulseTeal 2s ease-in-out infinite',
        'ticker': 'tickerSlide 30s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'scan': 'scanLine 4s ease-in-out infinite',
        'draw-reveal': 'drawReveal 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        animIn: {
          '0%': { opacity: '0', transform: 'translateY(24px)', filter: 'blur(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        pulseTeal: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(20, 184, 166, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(20, 184, 166, 0)' },
        },
        tickerSlide: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)', opacity: '0.6' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
        drawReveal: {
          '0%': { opacity: '0', strokeDashoffset: '800' },
          '100%': { opacity: '1', strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
};