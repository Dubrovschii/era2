/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        era: {
          bg: 'var(--era-bg)',
          bg1: 'var(--era-bg1)',
          bg2: 'var(--era-bg2)',
          bg3: 'var(--era-bg3)',
          line: 'var(--era-line)',
          fg: 'var(--era-fg)',
          fgDim: 'var(--era-fg-dim)',
          fgMute: 'var(--era-fg-mute)',
          fgLow: 'var(--era-fg-low)',
          accent: 'var(--era-accent)',
          accent2: 'var(--era-accent2)',
          accentSoft: 'var(--era-accent-soft)',
          accentHi: 'var(--era-accent-hi)',
          secondary: 'var(--secondary-secondary)',
        },
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace'],
      },
      fontSize: {
        h1: ['var(--h1-size)', { lineHeight: 'var(--h1-line)', letterSpacing: 'var(--h1-letter)' }],
        h2: ['var(--h2-size)', { lineHeight: 'var(--h2-line)', letterSpacing: 'var(--h2-letter)' }],
        h3: ['var(--h3-size)', { lineHeight: 'var(--h3-line)', letterSpacing: 'var(--h3-letter)' }],
        h4: ['var(--h4-size)', { lineHeight: 'var(--h4-line)', letterSpacing: 'var(--h4-letter)' }],
        body: ['var(--body-base-size)', { lineHeight: '1.5' }],
        'body-sm': ['var(--body-small-size)', { lineHeight: '1.5' }],
        label: ['var(--label-size)', { lineHeight: '1.4', letterSpacing: '0.05em' }],
        mono: ['var(--mono-base-size)', { lineHeight: '1.5' }],
      },
    },
  },
  plugins: [],
};
