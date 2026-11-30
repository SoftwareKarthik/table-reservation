/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#1A3C34', dark: '#122B25' },
        cream: '#FAF6F0',
        beige: '#EFE7DC',
        terracotta: { DEFAULT: '#C45C3E', dark: '#A9482D' },
        charcoal: '#1E1E1C',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
