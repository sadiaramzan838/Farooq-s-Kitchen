/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        charcoal: '#111827',
        gold: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24'
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Poppins"', 'sans-serif']
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 50%, #F59E0B 100%)',
        'dark-radial': 'radial-gradient(ellipse at top, #1c2536 0%, #0F172A 60%, #111827 100%)'
      },
      boxShadow: {
        gold: '0 0 40px rgba(245, 158, 11, 0.35)',
        'gold-lg': '0 0 80px rgba(245, 158, 11, 0.45)',
        premium: '0 20px 60px -15px rgba(0,0,0,0.6)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(6deg)' }
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' }
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(245,158,11,0.4), 0 0 0px rgba(245,158,11,0)' },
          '50%': { boxShadow: '0 0 55px rgba(245,158,11,0.75), 0 0 20px rgba(251,191,36,0.4)' }
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' }
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        glow: 'glow 2.5s ease-in-out infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
        blob: 'blob 10s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite'
      }
    }
  },
  plugins: []
}
