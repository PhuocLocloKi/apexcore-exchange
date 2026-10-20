import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx,js,jsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      /* ── Color tokens ─────────────────────────────── */
      colors: {
        bg: {
          0: 'var(--bg-0)',
          1: 'var(--bg-1)',
          2: 'var(--bg-2)',
        },
        line: 'var(--line)',
        text: {
          0: 'var(--text-0)',
          1: 'var(--text-1)',
          2: 'var(--text-2)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          soft: 'var(--accent-soft)',
          ink: 'var(--accent-ink)',
        },
        up: 'var(--up)',
        down: 'var(--down)',
      },

      /* ── Typography ───────────────────────────────── */
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 11vw, 11rem)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        'h1': ['clamp(2.75rem, 7vw, 6rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        'h2': ['clamp(2rem, 4.5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'h3': ['clamp(1.25rem, 2vw, 1.75rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'body-l': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'caption': ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.04em' }],
      },

      /* ── Spacing (8px base grid) ──────────────────── */
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        'section': 'clamp(96px, 14vh, 200px)',
        'container-px': 'clamp(20px, 4vw, 64px)',
      },
      maxWidth: {
        container: '1440px',
      },

      /* ── Border radius ────────────────────────────── */
      borderRadius: {
        sm: '12px',
        card: '20px',
        panel: '32px',
        pill: '999px',
      },

      /* ── Shadows ──────────────────────────────────── */
      boxShadow: {
        'gold-glow': '0 0 80px rgba(245, 184, 0, 0.12)',
        'card': '0 20px 60px rgba(0, 0, 0, 0.45)',
      },

      /* ── Z-index scale ────────────────────────────── */
      zIndex: {
        'canvas': '0',
        'content': '10',
        'sticky': '40',
        'header': '50',
        'mega': '60',
        'mobile-menu': '70',
        'cursor': '80',
        'preloader': '100',
      },

      /* ── Animation ────────────────────────────────── */
      transitionDuration: {
        'micro': '250ms',
        'reveal': '1000ms',
        'panel': '800ms',
      },

      /* ── Grid ─────────────────────────────────────── */
      gridTemplateColumns: {
        'layout': 'repeat(12, minmax(0, 1fr))',
      },
      gap: {
        'gutter': '24px',
      },

      /* ── Backdrop blur ────────────────────────────── */
      backdropBlur: {
        'header': '20px',
        'glass': '16px',
      },
    },
  },
  plugins: [],
};

export default config;
