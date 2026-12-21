import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class', '.dark-theme'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'var(--font-inter)',
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      colors: {
        charcoal: '#4A4A4A',
        dustyrose: '#E2B4BD',
        petal: '#F7D6D0',
        blushbg: '#FFF5F5',
        deeprose: '#9B5E6B',
      },
    },
  },
  plugins: [],
};

export default config;
