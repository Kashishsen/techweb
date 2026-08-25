/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F7F3ED',
          50: '#FCFAF7',
          100: '#F7F3ED',
          200: '#F1ECE5',
          300: '#E9E1D8',
        },
        obsidian: {
          DEFAULT: '#080A14',
          muted: '#555765',
        },
        festPurple: {
          DEFAULT: '#7C3AED',
          accent: '#9B6CFF',
          soft: '#E9DDFF',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'sans-serif'],
        heading: ['Inter', '-apple-system', 'SF Pro Display', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'fest-card': '0 10px 30px rgba(8, 10, 20, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        'fest-hover': '0 20px 40px rgba(124, 58, 237, 0.08), inset 0 1px 0 rgba(255, 255, 255, 1)',
        'fest-glow': '0 0 35px rgba(155, 108, 255, 0.25)',
        'fest-dark': '0 15px 35px rgba(8, 10, 20, 0.2)',
      },
      animation: {
        'float-slow': 'floatSlow 10s ease-in-out infinite alternate',
        'orbit-rotate': 'orbitRotate 25s linear infinite',
        'pulse-subtle': 'pulseSubtle 6s ease-in-out infinite alternate',
      },
      keyframes: {
        floatSlow: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
          '100%': { transform: 'translateY(0px)' },
        },
        orbitRotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseSubtle: {
          '0%': { opacity: '0.4' },
          '100%': { opacity: '0.7' },
        }
      }
    },
  },
  plugins: [],
}
