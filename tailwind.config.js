/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ocean': {
          50: '#f0f9fc',
          100: '#e0f2f7',
          200: '#b3dce8',
          300: '#7fc7d9',
          400: '#4ba3c5',
          500: '#2d7a9e',
          600: '#1f5a7a',
          700: '#0f3a4f',
          800: '#0a2332',
          900: '#051619',
        },
        'teal': {
          50: '#f0fdfc',
          100: '#ccfbf1',
          200: '#99f6f0',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        },
        'gold': {
          light: '#f4d9a6',
          medium: '#daa520',
          dark: '#b8860b',
        },
      },
      fontFamily: {
        'sans': ['system-ui', 'sans-serif'],
        'serif': ['Georgia', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(45, 122, 158, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(45, 122, 158, 0.8)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}