/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        herb: {
          green: '#4A7C59',
          mint: '#8FBC8F',
          red: '#C73E1D',
          yellow: '#F4C430',
          cream: '#FAF9F6',
          lightgreen: '#E8F5E9',
          brown: '#3E2723'
        }
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
