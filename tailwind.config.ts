import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0F1E',
        text: { DEFAULT: '#E9ECF8', muted: '#A7B0C5' },
        primary: '#E9ECF8',
        primaryText: '#0A0F1E'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.35)',
        glow: '0 8px 32px rgba(157,170,255,0.35)'
      },
      borderRadius: {
        '2xl': '1.25rem'
      }
    }
  },
  plugins: []
};

export default config;