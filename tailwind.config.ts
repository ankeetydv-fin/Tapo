import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        tapo: {
          primary: '#3b82f6',
          secondary: '#06b6d4',
          accent: '#a855f7',
          dark: '#000000',
          'dark-light': '#111111',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s infinite',
        'scanner-pulse': 'scanner-pulse 2s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
        'slide-in-up': 'slideInUp 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'data-flow': 'data-flow 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'orbit-slow': 'orbit 20s linear infinite',
        'orbit-medium': 'orbit 15s linear infinite',
        'orbit-fast': 'orbit 10s linear infinite',
        'line-flow': 'line-flow 8s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1440px',
        '2xl': '1920px',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
} satisfies Config
