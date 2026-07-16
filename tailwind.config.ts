import type { Config } from 'tailwindcss';

/**
 * STAR TOWN CARDS — design tokens
 * Deep-space ground, midnight surfaces, royal purple + electric cyan
 * cosmic accents, gold reserved for grails and primary CTAs.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        space: '#050505',
        void: '#0A0A14',
        midnight: '#0E1430',
        nebula: '#141B3C',
        royal: '#6D28D9',
        'royal-deep': '#3B1D8F',
        cyan: '#22D3EE',
        'cyan-hot': '#67E8F9',
        gold: '#F5C518',
        'gold-soft': '#E9C46A',
        star: '#F4F2FF',
        mist: '#A9B1D6',
        'mist-dim': '#5B6285',
        line: 'rgba(169,177,214,0.12)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        shell: '82rem',
      },
    },
  },
  plugins: [],
};

export default config;
