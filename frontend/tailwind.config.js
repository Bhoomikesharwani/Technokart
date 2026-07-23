/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#FF6B2C",
        "primary-dark": "#e55a1f",
        "primary-light": "#FFF0E8",
        "surface-cream": "#FFF8F0",
        "text-primary": "#1A1A2E",
        "text-secondary": "#6B7280",
        "text-muted": "#9CA3AF",
      },
    },
  },

  plugins: [],
};