/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        "primary" : "#03bafc",
        "secondary" :"#a503fc",
        "tertiary" : "#5e34eb",
      }
    },
  },
  plugins: [],
}
