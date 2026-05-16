/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        agri: {
          green: "#15803D",
          deep: "#064E3B",
          mint: "#10B981",
          sky: "#0EA5E9",
          soil: "#92400E",
          cream: "#F8FAF5",
        },
      },
      boxShadow: { soft: "0 10px 30px rgba(15, 23, 42, 0.08)" },
    },
  },
  plugins: [],
};
