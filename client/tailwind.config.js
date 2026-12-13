/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#FFFBEB',
          100: '#FFF3C4',
          200: '#FFE680',
          300: '#FFD93D',
          400: '#F7CF28',
          500: '#E5B800',
          600: '#C49A00',
          700: '#9A7800',
          800: '#6E5500',
          900: '#423300',
        },
        accent: {
          50:  '#FEF2F2',
          100: '#FEE2E0',
          200: '#FCC2BE',
          300: '#F5948E',
          400: '#DC433B',
          500: '#C9332B',
          600: '#A3241D',
          700: '#821B15',
          800: '#61130F',
          900: '#400C09',
        },
        cream: '#FFF8E7',
        dark: {
          900: '#0E0E11',
          800: '#16161B',
          700: '#202028',
          600: '#30303B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        comic: ['"Bangers"', '"Space Grotesk"', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'comic-sm': '3px 3px 0px #000000',
        'comic': '4px 4px 0px #000000',
        'comic-lg': '6px 6px 0px #000000',
        'comic-yellow': '4px 4px 0px #F7CF28',
        'comic-yellow-lg': '6px 6px 0px #F7CF28',
        'comic-red': '4px 4px 0px #C9332B',
        'comic-cream': '4px 4px 0px #FFF8E7',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'soundwave': {
          '0%, 100%': { height: '20px' },
          '50%': { height: '60px' },
        },
        'soundwave-2': {
          '0%, 100%': { height: '30px' },
          '50%': { height: '70px' },
        },
        'soundwave-3': {
          '0%, 100%': { height: '25px' },
          '50%': { height: '65px' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'scale-in': {
          '0%': { opacity: 0, transform: 'scale(0.95)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
        'slide-in-right': {
          '0%': { opacity: 0, transform: 'translateX(20px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        'slide-in-left': {
          '0%': { opacity: 0, transform: 'translateX(-20px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        'glow': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(252, 211, 77, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(252, 211, 77, 0.8)' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce-slow 3s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'soundwave': 'soundwave 0.6s ease-in-out infinite',
        'soundwave-2': 'soundwave-2 0.6s ease-in-out 0.1s infinite',
        'soundwave-3': 'soundwave-3 0.6s ease-in-out 0.2s infinite',
        'spin-slow': 'spin-slow 4s linear infinite',
        'scale-in': 'scale-in 0.5s ease-out',
        'slide-in-right': 'slide-in-right 0.5s ease-out',
        'slide-in-left': 'slide-in-left 0.5s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
