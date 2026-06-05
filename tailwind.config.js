/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily:{
        'klaxon-crunchy': ['Klaxon Crunchy', 'sans-serif'],
        'klaxon-smooth': ['Klaxon Smooth', 'sans-serif'],
        'klaxon': ['Klaxon', 'sans-serif'],
        'Oughter': ['Oughter'],
        'obrazec':['obrazec'],
         bebas: ['"Bebas Neue"', 'sans-serif'], 
      }
    },
  },
  plugins: [],
  darkMode:"class",
}