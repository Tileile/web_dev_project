/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'dark-green': '#16423C',
        'light-green': '#6A9C89',
        'avg-green': '#88BDA6',
        'accent-bg': '#afdbcb',
        'hint-of-green': '#e6f5ed',
        'main-bg': '#dcdedd'
      }
    },
  },
  plugins: [],
}

