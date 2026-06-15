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
          surface: '#1A1A1A',
          highlight: 'rgba(212, 175, 55, 0.1)',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scroll-reveal': 'scrollReveal 0.8s ease-out forwards',
        'float': 'float 8s ease-in-out infinite',
        'subtle-pulse': 'subtlePulse 4s ease-in-out infinite',
        'grain': 'grain 8s steps(10) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(1deg)' },
        },
        subtlePulse: {
          '0%, 100%': { opacity: '0.4', scale: '1' },
          '50%': { opacity: '0.7', scale: '1.05' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0%)' },
          '70%': { transform: 'translate(0%, 15%)' },
          '80%': { transform: 'translate(3%, 35%)' },
          '90%': { transform: 'translate(-10%, 10%)' },
        }
      },
      backgroundImage: {
        'luxury-gradient': 'radial-gradient(circle at top right, rgba(198, 142, 94, 0.12), transparent 50%), radial-gradient(circle at bottom left, rgba(61, 43, 31, 0.3), transparent 50%)',
      }
    },
  },
  plugins: [],
}
