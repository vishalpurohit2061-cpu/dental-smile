/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./styles/**/*.{css}"],
  theme: {
    extend: {
      colors: {
        primary: "#1FA67A",
        accentGray: "#F5F5F5",
        textBlack: "#111111"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 12px 35px rgba(0, 0, 0, 0.08)"
      }
    }
  },
  plugins: []
};

