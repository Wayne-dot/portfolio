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
        primary: {
          DEFAULT: '#262626',
          foreground: '#ffffff',
        },
        emerald: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        teal: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        stone: {
          50: '#ffffff',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#404040',
          700: '#262626',
          800: '#171717',
          900: '#0a0a0a',
          950: '#000000',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #262626 0%, #525252 100%)',
      },
      boxShadow: {
        'soft': '0 2px 10px -3px rgba(0, 0, 0, 0.08), 0 1px 3px -1px rgba(0, 0, 0, 0.05)',
        'glow': '0 10px 40px -10px rgba(0, 0, 0, 0.35)',
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': 'hsl(0, 0%, 30%)',
            '--tw-prose-headings': 'hsl(0, 0%, 10%)',
            '--tw-prose-links': 'hsl(0, 0%, 15%)',
            '--tw-prose-bold': 'hsl(0, 0%, 10%)',
            '--tw-prose-captions': 'hsl(0, 0%, 45%)',
            '--tw-prose-quote-borders': 'hsl(0, 0%, 80%)',
            '--tw-prose-hr': 'hsl(0, 0%, 90%)',
          },
        },
        invert: {
          css: {
            '--tw-prose-body': 'hsl(0, 0%, 85%)',
            '--tw-prose-headings': 'hsl(0, 0%, 98%)',
            '--tw-prose-links': 'hsl(0, 0%, 85%)',
            '--tw-prose-bold': 'hsl(0, 0%, 98%)',
            '--tw-prose-captions': 'hsl(0, 0%, 65%)',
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
