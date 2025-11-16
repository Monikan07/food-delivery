/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fff5f2",
          100: "#ffe8e0",
          200: "#ffd5c7",
          300: "#ffb8a0",
          400: "#ff9069",
          500: "#FF6B35",
          600: "#ed4f1f",
          700: "#c73d15",
          800: "#9e3415",
          900: "#7f3016",
        },
        secondary: {
          50: "#f0f7ff",
          100: "#e0efff",
          200: "#b9deff",
          300: "#7cc4ff",
          400: "#36a5ff",
          500: "#004E89",
          600: "#0d7ef5",
          700: "#0a66d1",
          800: "#0f52aa",
          900: "#12478b",
        },
        accent: "#F77F00",
        success: "#06D6A0",
        danger: "#EF476F",
        warning: "#FFD60A",
      },
      spacing: {
        "128": "32rem",
        "144": "36rem",
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        "soft": "0 2px 8px rgba(0, 0, 0, 0.04)",
        "medium": "0 4px 12px rgba(0, 0, 0, 0.08)",
        "large": "0 10px 25px rgba(0, 0, 0, 0.1)",
        "xl-soft": "0 20px 40px rgba(0, 0, 0, 0.08)",
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
}