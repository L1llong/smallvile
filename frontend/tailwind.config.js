/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-dark': '#020000',
      },
      fontFamily: {
        'noto': ['Noto Sans', 'sans-serif'],
        'ptsans': ['PT Sans', 'sans-serif'],
        'arial': ['Arial Narrow', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        'content': '1216px',
      }
    },
  },
  plugins: [],
}
