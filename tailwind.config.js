/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#B22222',
        'primary-dark': '#8B1A1A',
        'primary-light': '#CC2E2E',
      },
      fontFamily: {
        sans: [
          'Noto Sans TC',
          'Noto Sans JP',
          'Noto Sans KR',
          'Noto Sans',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
