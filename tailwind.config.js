/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d"
        },
        mint: "#f8fffb",
        cloud: "#f8fbff",
        ink: "#102318"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(34, 197, 94, 0.22)",
        soft: "0 18px 55px rgba(15, 118, 79, 0.12)"
      },
      backgroundImage: {
        "grid-soft":
          "linear-gradient(rgba(14, 165, 233, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 197, 94, 0.07) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
