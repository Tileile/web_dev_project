/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-green': '#16423C',
        'light-green': '#6A9C89',
        'accent-bg': '#C4DAD2',
        'main-bg': '#E9EFEC'
      }
    },
  },
  plugins: [],
}

