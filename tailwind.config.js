/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        agave: {
          950: '#0E1F18',
          900: '#13261D',
          800: '#1B3A2F',
          700: '#234A3B',
          600: '#2F5E4B',
          500: '#3E7860',
          400: '#6FA088',
        },
        terracotta: {
          600: '#A8472B',
          500: '#C25A37',
          400: '#D27B58',
        },
        amber: {
          gold: '#C9892F',
          light: '#E0A94B',
        },
        bone: {
          50: '#FBF8F1',
          100: '#F5F0E4',
          200: '#EBE3D2',
          300: '#DBCFB6',
        },
        charcoal: '#171513',
      },
      boxShadow: {
        soft: '0 2px 20px -6px rgba(23,21,19,0.12)',
        card: '0 8px 40px -12px rgba(23,21,19,0.18)',
        lift: '0 20px 60px -20px rgba(23,21,19,0.32)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both',
        shimmer: 'shimmer 8s linear infinite',
      },
    },
  },
  plugins: [],
}
