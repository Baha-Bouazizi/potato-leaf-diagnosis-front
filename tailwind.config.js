/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
      },
      colors: {
        accent: {
          lime: "#aaff00",
          mag: "#ff00ff",
          cyan: "#00e5ff",
        },
      },
    },
  },
  plugins: [],
};
