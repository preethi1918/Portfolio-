/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        canvas: '#090D18',
        elevated: '#111827',
        surface: '#151E2E',
        'surface-hover': '#1B273B',
        electric: '#2563EB',
        'electric-hover': '#1D4ED8',
        cyan: '#38BDF8',
        ink: '#E5E7EB',
        secondary: '#94A3B8',
        border: '#253247',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        display: ['clamp(2.4rem, 4.8vw, 4.15rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        h1: ['clamp(1.875rem, 3.3vw, 2.75rem)', { lineHeight: '1.14', letterSpacing: '-0.025em' }],
        h2: ['clamp(1.45rem, 2.3vw, 1.95rem)', { lineHeight: '1.22', letterSpacing: '-0.02em' }],
        h3: ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.01em' }],
        lead: ['1.125rem', { lineHeight: '1.68' }],
        body: ['1rem', { lineHeight: '1.68' }],
        caption: ['0.8125rem', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        eyebrow: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.14em' }],
      },
      maxWidth: {
        content: '74rem',
        prose: '62ch',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
      },
      boxShadow: {
        card: '0 12px 32px -16px rgba(0, 0, 0, 0.55)',
        'glow-blue': '0 0 32px -8px rgba(37, 99, 235, 0.42)',
        'glow-cyan': '0 0 42px -12px rgba(56, 189, 248, 0.28)',
      },
      transitionDuration: {
        200: '200ms',
        300: '300ms',
      },
    },
  },
  plugins: [],
};
