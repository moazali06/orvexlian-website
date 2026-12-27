/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0A192F",
        accent: "#3B82F6",
        secondary: "#22D3EE",
      },
    },
  },
  plugins: [],
}