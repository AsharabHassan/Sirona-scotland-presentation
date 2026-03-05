import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1A1F3C',
          light: '#1E2442',
          mid: '#232847',
        },
        teal: {
          DEFAULT: '#00B4D8',
          dim: 'rgba(0,180,216,0.15)',
          glow: 'rgba(0,180,216,0.4)',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        ui: ['DM Sans', 'sans-serif'],
        montserrat: ['DM Sans', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s ease-out forwards',
        'scan': 'scan 4s linear infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,180,216,0.2)' },
          '50%': { boxShadow: '0 0 60px rgba(0,180,216,0.5)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'breathe': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
