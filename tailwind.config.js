/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#14121F',
          lift: '#1D1A2E',
          deep: '#0E0C17',
        },
        violet: {
          DEFAULT: '#7C3AED',
          glow: '#A78BFA',
          dark: '#5B21B6',
        },
        lime: {
          DEFAULT: '#CFFF04',
          hover: '#B5DF00',
        },
        coral: {
          DEFAULT: '#FF5C7A',
          hover: '#E04865',
        },
        muted: '#B4AFC7',
      },
      fontFamily: {
        display: ['"Clash Display"', 'Outfit', 'sans-serif'],
        sans: ['Inter', 'Satoshi', 'sans-serif'],
      },
      borderRadius: {
        '20px': '20px',
        '28px': '28px',
      },
      boxShadow: {
        'lime-glow': '0 0 25px rgba(207, 255, 4, 0.4)',
        'violet-glow': '0 0 35px rgba(124, 58, 237, 0.35)',
        'coral-glow': '0 0 30px rgba(255, 92, 122, 0.35)',
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 2.5s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.08)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
    },
  },
  plugins: [],
};
