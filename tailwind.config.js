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
        canvas: '#F3F7FC',
        pastel: '#DCEBFA',
        'light-blue': '#EAF2FB',
        navy: '#142D4E',
        'navy-hover': '#1D3E6B',
        'secondary-blue': '#7298C5',
        surface: '#FFFFFF',
        ink: '#26364A',
        secondary: '#738196',
        border: '#D8E3F0',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', '"DM Serif Display"', 'Georgia', 'serif'],
      },
      fontSize: {
        display: ['clamp(2.5rem, 5.2vw, 4.35rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        h1: ['clamp(2rem, 3.6vw, 3rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        h2: ['clamp(1.5rem, 2.4vw, 2rem)', { lineHeight: '1.22', letterSpacing: '-0.015em' }],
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
        card: '0 8px 30px -12px rgba(20, 45, 78, 0.08)',
        float: '0 14px 36px -10px rgba(20, 45, 78, 0.14)',
      },
      transitionDuration: {
        200: '200ms',
        300: '300ms',
      },
    },
  },
  plugins: [],
};
