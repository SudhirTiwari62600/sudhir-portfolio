/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0a0e1a",
          surface: "#0f1424",
          card: "#131a2e",
          border: "#1e263d",
        },
        accent: {
          blue: "#4f6df5",
          purple: "#9b5cf6",
          blueLight: "#7b93ff",
          purpleLight: "#c08bfb",
        },
        text: {
          primary: "#eef1fb",
          secondary: "#a3acc9",
          muted: "#6b7494",
        },
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #4f6df5 0%, #9b5cf6 100%)",
        "brand-gradient-soft":
          "linear-gradient(135deg, rgba(79,109,245,0.15) 0%, rgba(155,92,246,0.15) 100%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(155,92,246,0.15), 0 8px 30px -8px rgba(79,109,245,0.35)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
