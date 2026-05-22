/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17211d",
        reef: "#0f766e",
        sun: "#f5b84b",
        cloud: "#f7f4ed",
        tide: "#e6f2ef",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(23, 33, 29, 0.14)",
      },
    },
  },
  plugins: [],
};
