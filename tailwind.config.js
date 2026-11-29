/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#14213D',
          action: '#D62828',
          accent: '#E56B6F',
          bg: '#FDFBF7',
          ink: '#1D1E2C',
          primarySoft: '#E8EBF2',
          actionSoft: '#FCEAEA',
        },
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 20px 60px rgba(20, 33, 61, 0.08)',
      },
    },
  },
  plugins: [],
}
