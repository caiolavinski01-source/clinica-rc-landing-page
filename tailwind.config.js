/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF6F1",
        blush: "#EFE1D6",
        bronze: "#C6A17C",
        gold: "#AE8A54",
        espresso: "#3A2E27",
        charcoal: "#2B2220",
      },
      fontFamily: {
        serif: ["Fraunces", "serif"],
        sans: ["Manrope", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      borderRadius: {
        arch: "999px 999px 0 0",
      },
    },
  },
  plugins: [],
};
