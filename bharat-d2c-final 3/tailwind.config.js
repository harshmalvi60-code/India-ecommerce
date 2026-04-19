/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    screens: {
      xs:  "420px",
      sm:  "640px",
      md:  "768px",
      lg:  "1024px",
      xl:  "1280px",
      "2xl":"1536px",
    },
    extend: {
      fontFamily: {
        heading: ['"Montserrat"', "system-ui", "sans-serif"],
        sans:    ['"Poppins"', "system-ui", "sans-serif"],
        serif:   ['"Montserrat"', "system-ui", "sans-serif"],
        mono:    ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: {
        editorial: "1400px",
      },
    },
  },
  plugins: [],
};
