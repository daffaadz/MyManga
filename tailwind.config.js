/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors : {
        '1' : '#FF6500',
        '2' : '#1E3E62',
        '3' : '#0B192C',
        '4' : '#000000'
      }
    },
  },
  plugins: [],
}