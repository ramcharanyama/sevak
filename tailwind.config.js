/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E6B4A',
          50:  '#E8F5EE',
          100: '#C5E6D6',
          200: '#9DD4B8',
          300: '#70C29A',
          400: '#4DB383',
          500: '#1E6B4A',
          600: '#185C3F',
          700: '#124D34',
          800: '#0D3E29',
          900: '#07291A',
        },
        accent: {
          DEFAULT: '#A8D672',
          light: '#C5E89A',
          dark: '#89C04A',
        },
        card: '#F7F8FA',
        surface: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        card: '0 2px 16px rgba(0,0,0,0.07)',
        'card-lg': '0 4px 24px rgba(0,0,0,0.10)',
        'bottom-nav': '0 -2px 20px rgba(0,0,0,0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'skeleton': 'skeleton 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        skeleton: {
          '0%, 100%': { backgroundColor: '#F0F0F0' },
          '50%': { backgroundColor: '#E0E0E0' },
        },
      },
    },
  },
  plugins: [],
}
