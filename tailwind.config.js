/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
 content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        googleMedium: ["googleMedium", "sans-serif"],
        googleNormal: ["googleNormal", "sans-serif"]
      }
    },
  },
  plugins: [],
}

