/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          caramel: '#C68E5E',
          cocoa: '#3D2B1F',
          cream: '#F5EFE6',
          rose: '#D4A373',
          gold: '#D4AF37',
        },
        luxury: {
          black: '#0A0A0A',
          dark: '#121212',
          highlight: 'rgba(212, 175, 55, 0.1)',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scroll-reveal': 'scrollReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'grain': 'grain 8s steps(10) infinite',
        'subtle-pulse': 'subtlePulse 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(-5%, -5%)' },
          '10%': { transform: 'translate(-15%, -15%)' },
          '20%': { transform: 'translate(-5%, -10%)' },
          '30%': { transform: 'translate(-15%, -5%)' },
          '40%': { transform: 'translate(-5%, -15%)' },
          '50%': { transform: 'translate(-15%, -10%)' },
          '60%': { transform: 'translate(-5%, -5%)' },
          '70%': { transform: 'translate(-15%, -15%)' },
          '80%': { transform: 'translate(-5%, -10%)' },
          '90%': { transform: 'translate(-15%, -5%)' },
        },
        subtlePulse: {
          '0%, 100%': { opacity: '0.4', scale: '1' },
          '50%': { opacity: '0.6', scale: '1.05' },
        }
      }
    },
  },
  plugins: [],
}
