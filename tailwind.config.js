/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0A0A0A",
          surface: "#151515",
          accent: "#D4AF37",
          primary: "#FFFFFF",
          secondary: "#BDBDBD",
          border: "rgba(255,255,255,0.08)",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["'Playfair Display'", "serif"],
      },
      letterSpacing: {
        widest: "0.15em",
        mega: "0.2em",
      }
    },
  },
  plugins: [],
}

