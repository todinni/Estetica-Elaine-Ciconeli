/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nude-50': '#FDF8F3',
        'nude-100': '#F5EBE0',
        'nude-200': '#E8D5C4',
        'nude-300': '#D4B8A0',
        'nude-400': '#C4A484',
        'nude-500': '#B8956A',
        'gold-100': '#F5E6D3',
        'gold-200': '#E8D4B8',
        'gold-300': '#D4B896',
        'gold-400': '#C4A078',
        'gold-500': '#B89060',
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'lato': ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
