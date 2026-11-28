/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#EAF2EE',
          100: '#CFE1D7',
          200: '#A2C3B2',
          300: '#71A18A',
          400: '#467C65',
          500: '#2A5E49',
          600: '#1B4838',
          700: '#14372C',
          800: '#0E2A22',
          900: '#071C17',
          950: '#04110E',
        },
        sand: {
          50: '#FBF8F1',
          100: '#F5EFE2',
          200: '#E9DFCB',
          300: '#D8C6A6',
          400: '#C2A87F',
          500: '#A98559',
          600: '#8C6943',
          700: '#6D5036',
          800: '#4B3828',
          900: '#2E241B',
        },
        gold: {
          300: '#E4C86E',
          400: '#D6B347',
          500: '#C9A227',
          600: '#A6841E',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        urdu: ['"Noto Naskh Arabic"', '"Noto Nastaliq Urdu"', 'serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -30px rgba(7, 28, 23, 0.35)',
        lift: '0 24px 50px -24px rgba(7, 28, 23, 0.45)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(100deg, rgba(7,28,23,.94) 0%, rgba(7,28,23,.72) 45%, rgba(7,28,23,.18) 100%)',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slowZoom: { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.08)' } },
      },
      animation: {
        'fade-up': 'fadeUp .7s ease-out both',
        'slow-zoom': 'slowZoom 24s ease-out alternate infinite',
      },
    },
  },
  plugins: [],
};
