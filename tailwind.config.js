import { COULEURS } from "./src/config.js";

// Les couleurs "eco-50 … eco-900" viennent de src/config.js :
// tu changes la palette à un seul endroit.
export default {
  darkMode: "class", // le mode sombre s'active avec la classe "dark" sur <html>
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { eco: COULEURS.eco },
    },
  },
  plugins: [],
};