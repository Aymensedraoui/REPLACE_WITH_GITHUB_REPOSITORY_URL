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
          black: '#080808',
          dark: '#121212',
          soft: '#1A1A1A',
          highlight: 'rgba(198, 142, 94, 0.15)',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scroll-reveal': 'scrollReveal 0.8s ease-out forwards',
        'float': 'float 8s ease-in-out infinite',
        'subtle-pulse': 'subtlePulse 4s ease-in-out infinite',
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
        }
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C68E5E 0%, #D4A373 50%, #C68E5E 100%)',
        'dark-gradient': 'radial-gradient(circle at center, #121212 0%, #080808 100%)',
      },
      boxShadow: {
        'luxury-glow': '0 0 40px rgba(198, 142, 94, 0.1)',
        'luxury-hover': '0 20px 40px rgba(0, 0, 0, 0.4)',
      }
    },
  },
  plugins: [],
}
