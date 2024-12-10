/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        'dark-green': '#16423C',
        'light-green': '#286e53',
        'avg-green': '#5c9c80',
        'accent-bg': '#98c9b7',
        'hint-of-green': '#e6f5ed',
        'main-bg': '#dcdedd'
      }
    },
  },
  plugins: [],
}

