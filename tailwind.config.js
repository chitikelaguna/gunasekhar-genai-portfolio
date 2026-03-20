/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00D9FF',
        secondary: '#8A2BE2',
        highlight: '#00FF88',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'gradient': 'gradient 8s ease infinite',
        'glow-pulse': 'glow-pulse 2.5s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6', boxShadow: '0 0 20px rgba(0, 217, 255, 0.2)' },
          '50%': { opacity: '1', boxShadow: '0 0 32px rgba(0, 217, 255, 0.4)' },
        },
      },
      backgroundSize: {
        '300': '300% 300%',
      },
      boxShadow: {
        'glow': '0 0 24px rgba(0, 217, 255, 0.25)',
        'glow-lg': '0 0 40px rgba(0, 217, 255, 0.2)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
}
