import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        hand: ['var(--font-hand)', 'cursive'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui'],
        display: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      colors: {
        // dark gallery palette (reference screenshot 3)
        ink: {
          950: '#050506',
          900: '#0a0a0c',
          800: '#121215',
          700: '#1c1c21',
          600: '#2a2a31',
        },
        chrome: {
          hi: '#f4f5f7',
          mid: '#b9bcc4',
          lo: '#6d7078',
        },
        blush: '#e0508f',
        // Warmer than --paper; the trip pages sit on this.
        card: '#f5f2e9',
      },
      transitionTimingFunction: {
        liquid: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'grain-shift': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '20%': { transform: 'translate(-2%, 1%)' },
          '40%': { transform: 'translate(1%, -2%)' },
          '60%': { transform: 'translate(-1%, 2%)' },
          '80%': { transform: 'translate(2%, -1%)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        grain: 'grain-shift 1.2s steps(2) infinite',
        float: 'float-slow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
