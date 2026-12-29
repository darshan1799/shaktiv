/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#111827',
        gold: {
          DEFAULT: '#C8962E',
          deep: '#A87A1E',
          soft: '#F3E7CC',
        },
        paper: '#F9FAFB',
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        wideish: '0.18em',
      },
    },
  },
  plugins: [],
};
