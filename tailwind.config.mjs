/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: 'rgb(var(--ink) / <alpha-value>)',
        gold: {
          DEFAULT: '#d6b479',
          deep: '#A87A1E',
          soft: '#F3E7CC',
        },
        paper: 'rgb(var(--page) / <alpha-value>)',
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
