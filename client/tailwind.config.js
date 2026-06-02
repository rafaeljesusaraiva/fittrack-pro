import { defineConfig } from 'tailwindcss/defaultConfig'

export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: {
          950: '#080c10',
          900: '#0e1419',
          850: '#111a24',
          800: '#16202e',
          750: '#1e2d3d',
          700: '#243447',
          400: '#64748b',
          200: '#cbd5e1',
          50: '#f8fafc',
        },
        brand: {
          cyan: '#22d3ee',
          green: '#22d96a',
          amber: '#fb923c',
          purple: '#a78bfa',
          red: '#f87171',
        },
      },
      fontFamily: {
        sans: ['Figtree', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      keyframes: {
        shake: {
          '0%,100%': { transform: 'translateX(0)' },
          '20%,60%': { transform: 'translateX(-6px)' },
          '40%,80%': { transform: 'translateX(6px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shake: 'shake 0.45s ease-in-out',
        fadeIn: 'fadeIn 0.2s ease-out',
      },
    },
  },
  plugins: [],
})