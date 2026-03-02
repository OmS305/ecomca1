/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#fdfcfb',
          100: '#f8f6f3',
          200: '#f0ebe3',
          300: '#e8dfd3',
          400: '#d4c4b0',
          500: '#c0a98d',
        },
        gold: {
          400: '#d4af37',
          500: '#c5a028',
        }
      }
    },
  },
  plugins: [],
}
