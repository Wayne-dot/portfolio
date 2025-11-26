import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gray: {
          50: '#ffffff',
          100: '#f9f9f9',
          200: '#f0f0f0',
          300: '#e0e0e0',
          400: '#b3b3b3',
          500: '#808080',
          600: '#666666',
          700: '#4d4d4d',
          800: '#333333',
          900: '#1a1a1a',
          950: '#000000',
        },
        teal: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
        primary: {
          DEFAULT: '#0d9488',
          foreground: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': 'hsl(0, 0%, 20%)',
            '--tw-prose-headings': 'hsl(0, 0%, 10%)',
            '--tw-prose-links': 'hsl(0, 0%, 0%)',
            '--tw-prose-bold': 'hsl(0, 0%, 0%)',
            '--tw-prose-captions': 'hsl(0, 0%, 50%)',
            '--tw-prose-quote-borders': 'hsl(0, 0%, 90%)',
            '--tw-prose-hr': 'hsl(0, 0%, 90%)',
          },
        },
        invert: {
          css: {
            '--tw-prose-body': 'hsl(0, 0%, 90%)',
            '--tw-prose-headings': 'hsl(0, 0%, 100%)',
            '--tw-prose-links': 'hsl(0, 0%, 100%)',
            '--tw-prose-bold': 'hsl(0, 0%, 100%)',
            '--tw-prose-captions': 'hsl(0, 0%, 70%)',
            '--tw-prose-quote-borders': 'hsl(0, 0%, 30%)',
            '--tw-prose-hr': 'hsl(0, 0%, 20%)',
          },
        },
      },
    },
  },
  plugins: [
    typography,
  ],
}

export default config;
