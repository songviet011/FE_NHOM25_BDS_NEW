/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        dark: "#0f172a",
        soft: "#f1f5f9",
      },
      boxShadow: {
        card: "0 10px 25px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
};